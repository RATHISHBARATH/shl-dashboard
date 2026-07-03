import pytest
from src.retrieval import RetrievalEngine


def test_retrieval_returns_items(retrieval):
    results = retrieval.search("Java developer", level="mid")
    assert len(results) <= 10
    assert any("Java" in r["name"] for r in results)


def test_filter_by_level(retrieval):
    results = retrieval.search("Python", level="entry")
    for r in results:
        job_levels = r.get("job_levels", [])
        assert any(lvl in ["Entry-Level", "Graduate"] for lvl in job_levels)