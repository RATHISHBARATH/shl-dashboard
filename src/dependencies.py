# src/dependencies.py
from functools import lru_cache
from fastapi import Depends
from src.catalog import CatalogRepository
from src.embedding import EmbeddingModel
from src.retrieval import RetrievalEngine
from src.llm_client import LLMClient
from src.agent import Agent
from src.config import get_settings

settings = get_settings()

# We use a simple singleton pattern via globals to avoid re‑building the index on every request.
_catalog = None
_embedding = None
_retrieval = None
_llm = None
_agent = None


async def get_catalog() -> CatalogRepository:
    global _catalog
    if _catalog is None:
        _catalog = CatalogRepository()
    return _catalog


async def get_embedding() -> EmbeddingModel:
    global _embedding
    if _embedding is None:
        _embedding = EmbeddingModel()
    return _embedding


async def get_retrieval(
    catalog: CatalogRepository = Depends(get_catalog),
    embedding: EmbeddingModel = Depends(get_embedding),
) -> RetrievalEngine:
    global _retrieval
    if _retrieval is None:
        _retrieval = RetrievalEngine(catalog, embedding)
    return _retrieval


async def get_llm() -> LLMClient:
    global _llm
    if _llm is None:
        _llm = LLMClient()
    return _llm


async def get_agent(
    catalog: CatalogRepository = Depends(get_catalog),
    retrieval: RetrievalEngine = Depends(get_retrieval),
    llm: LLMClient = Depends(get_llm),
) -> Agent:
    global _agent
    if _agent is None:
        _agent = Agent(catalog, retrieval, llm)
    return _agent