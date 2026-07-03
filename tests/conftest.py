import pytest
from unittest.mock import AsyncMock
from src.catalog import CatalogRepository
from src.embedding import EmbeddingModel
from src.retrieval import RetrievalEngine
from src.llm_client import LLMClient
from src.agent import Agent


@pytest.fixture(scope="session")
def catalog():
    return CatalogRepository()


@pytest.fixture(scope="session")
def embedding():
    return EmbeddingModel()


@pytest.fixture(scope="session")
def retrieval(catalog, embedding):
    return RetrievalEngine(catalog, embedding)


@pytest.fixture(scope="session")
def llm_mock():
    mock = AsyncMock(spec=LLMClient)
    mock.extract_structured.return_value = {"role": "Java developer", "level": "mid", "skills": ["Java"], "test_types": []}
    mock.simple_completion.return_value = "Here are some assessments."
    return mock


@pytest.fixture(scope="function")
def agent(catalog, retrieval, llm_mock):
    return Agent(catalog, retrieval, llm_mock)