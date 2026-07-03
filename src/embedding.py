import numpy as np
from sentence_transformers import SentenceTransformer
from loguru import logger
from src.exceptions import EmbeddingError
from src.config import get_settings

settings = get_settings()


class EmbeddingModel:
    def __init__(self):
        try:
            self._model = SentenceTransformer(settings.embedding_model)
            logger.info(f"Loaded embedding model: {settings.embedding_model}")
        except Exception as e:
            logger.error(f"Failed to load embedding model: {e}")
            raise EmbeddingError(f"Could not load embedding model: {e}") from e

    def encode(self, texts: list[str]) -> np.ndarray:
        if not texts:
            return np.array([])
        try:
            embeddings = self._model.encode(texts, show_progress_bar=False)
            # Fix: ensure the array is passed correctly
            norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
            embeddings = embeddings / norms
            return embeddings.astype(np.float32)
        except Exception as e:
            logger.error(f"Embedding generation failed: {e}")
            raise EmbeddingError(f"Failed to generate embeddings: {e}") from e