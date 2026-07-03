# src/config.py
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field

class Settings(BaseSettings):
    llm_provider: str = Field("groq", pattern="^(groq|openai)$")
    groq_api_key: str = ""
    groq_model: str = "llama-3.3-70b-versatile"
    openai_api_key: str = ""
    openai_model: str = "gpt-3.5-turbo"
    log_level: str = "INFO"
    embedding_model: str = "all-MiniLM-L6-v2"
    catalog_path: str = "data/catalog.json"
    embeddings_cache_path: str = "data/embeddings.faiss"
    top_k_retrieval: int = 20
    max_recommendations: int = 10
    similarity_threshold: float = 0.2
    vector_dimension: int = 384
    rate_limit_per_minute: int = 60
    allowed_origins: str = "*"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

@lru_cache
def get_settings() -> Settings:
    return Settings()