import pytest
from src.catalog import CatalogRepository


def test_catalog_loads():
    catalog = CatalogRepository()
    assert len(catalog.items) > 0
    assert catalog.get_by_id("4302") is not None


def test_test_type_mapping():
    catalog = CatalogRepository()
    assert catalog.get_test_type(["Ability & Aptitude"]) == "A"
    assert catalog.get_test_type(["Unknown"]) == "K"