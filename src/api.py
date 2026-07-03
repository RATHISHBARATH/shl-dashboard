import asyncio
import os
import re
import traceback
from typing import List, Optional

from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from loguru import logger
from sentence_transformers import SentenceTransformer

from src.models import ChatRequest, ChatResponse, SearchRequest, SearchResponse, RecommendationResult
from src.agent import Agent
from src.dependencies import get_agent, get_retrieval
from src.retrieval import RetrievalEngine
from src.exceptions import SHLRecommenderError
from src.middleware import RequestIDMiddleware
from src.health import router as health_router
from src.stats import router as stats_router, log_search
import src.config

settings = src.config.get_settings()
limiter = Limiter(key_func=get_remote_address)

def custom_rate_limit_handler(request: Request, exc: Exception) -> JSONResponse:
    if not isinstance(exc, RateLimitExceeded):
        raise exc
    headers = {}
    retry_after = getattr(exc, "retry_after", None)
    if retry_after is not None:
        headers["Retry-After"] = str(retry_after)
    return JSONResponse(
        status_code=429,
        content={
            "error": "Rate limit exceeded",
            "detail": "Too many requests. Please slow down.",
            "retry_after": retry_after,
        },
        headers=headers,
    )

def create_app() -> FastAPI:
    app = FastAPI(
        title="SHL Assessment Recommender",
        version="1.0.0",
        description="Conversational agent & Semantic Search for SHL assessment recommendations.",
        docs_url="/docs",
        redoc_url="/redoc",
    )

    # --- CORS ---
    origins_from_settings = settings.allowed_origins.split(",") if settings.allowed_origins else []
    origins_from_settings = [origin.strip() for origin in origins_from_settings if origin.strip()]
    local_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
    allowed_origins = list(set(origins_from_settings + local_origins))
    logger.info(f"Allowed CORS origins: {allowed_origins}")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(RequestIDMiddleware)

    # Rate limiting setup
    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, custom_rate_limit_handler)

    # Routers
    app.include_router(health_router, prefix="", tags=["health"])
    # ✅ FIX: Remove prefix so /stats works directly
    app.include_router(stats_router, prefix="", tags=["stats"])

    # Global exception handler
    @app.exception_handler(Exception)
    async def generic_exception_handler(request: Request, exc: Exception):
        logger.critical(f"UNHANDLED EXCEPTION: {exc}")
        logger.critical(traceback.format_exc())
        return JSONResponse(
            status_code=500,
            content={"detail": f"CRITICAL SERVER ERROR: {str(exc)}"},
        )

    # ---- POST /chat ----
    @app.post("/chat", response_model=ChatResponse)
    @limiter.limit(f"{settings.rate_limit_per_minute}/minute")
    async def chat(
        request: Request,
        chat_request: ChatRequest,
        agent: Agent = Depends(get_agent),
    ):
        try:
            if not chat_request.messages:
                raise HTTPException(status_code=400, detail="No messages provided")

            # Timeout of 25 seconds (leaves 5s buffer for 30s total limit)
            async with asyncio.timeout(25):
                response = await agent.process(chat_request.messages)

            if response is None:
                logger.warning("Agent returned None!")
                return ChatResponse(
                    recommendations=[],
                    reply="No matching assessments found.",
                    end_of_conversation=True,
                )
            return response

        except TimeoutError:
            raise HTTPException(status_code=504, detail="Request timeout. Please try again.")
        except SHLRecommenderError as e:
            logger.error(f"Agent error: {e}")
            raise HTTPException(status_code=500, detail=f"Agent Error: {str(e)}")
        except Exception as e:
            tb_str = traceback.format_exc()
            logger.error(f"Unhandled error in chat endpoint: {tb_str}")
            raise HTTPException(
                status_code=500,
                detail=f"Backend crash: {str(e)}\n{tb_str[:200]}",
            )

    # ---- POST /api/recommendations (direct search endpoint) ----
    @app.post("/api/recommendations", response_model=SearchResponse)
    @limiter.limit(f"{settings.rate_limit_per_minute}/minute")
    async def search_recommendations(
        request: Request,
        search_request: SearchRequest,
        retrieval: RetrievalEngine = Depends(get_retrieval),
    ):
        try:
            raw_query = search_request.query.strip()
            if not raw_query:
                return SearchResponse(originalQuery="", recommendations=[])

            results = retrieval.search(query=raw_query)

            # 🔁 Log the search for analytics
            log_search(raw_query, results, 0.5)

            formatted = [
                {
                    "id": int(r.get("entity_id", 0)),
                    "title": r.get("name", "Unknown"),
                    "name": r.get("name", "Unknown"),
                    "role": "General",
                    "skills": r.get("keys", []),
                    "seniority": r.get("job_levels", ["N/A"])[0] if r.get("job_levels") else "N/A",
                    "years_experience": None,
                    "category": r.get("keys", ["General"])[0] if r.get("keys") else "General",
                    "score": r.get("score", 0),
                    "reasons": r.get("reasons", []),
                }
                for r in results
            ]
            return SearchResponse(
                originalQuery=raw_query,
                score=formatted[0]["score"] if formatted else None,
                recommendations=formatted,
            )
        except Exception as e:
            logger.error(traceback.format_exc())
            raise HTTPException(status_code=500, detail="Search Engine Error")

    return app