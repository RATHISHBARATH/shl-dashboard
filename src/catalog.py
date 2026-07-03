import json
from pathlib import Path
from typing import List, Dict, Any, Optional
from loguru import logger
from src.exceptions import CatalogLoadError


class CatalogRepository:
    def __init__(self):
        self._items: List[Dict[str, Any]] = []
        self._load()

    def _load(self) -> None:
        from src.config import get_settings
        settings = get_settings()

        try:
            path = Path(settings.catalog_path)
            if not path.exists():
                raise FileNotFoundError(f"Catalog file not found: {path}")
            with open(path, "r", encoding="utf-8-sig") as f:
                data = json.load(f)

            # Normalize and filter
            filtered = []
            for item in data:
                # Normalise fields
                if isinstance(item.get("keys"), str):
                    item["keys"] = [item["keys"]]
                if isinstance(item.get("job_levels"), str):
                    item["job_levels"] = [item["job_levels"]]
                if not item.get("description"):
                    item["description"] = ""

                # --- FILTER: exclude Pre‑packaged Job Solutions ---
                name_lower = item.get("name", "").lower()
                # 1. Exclude any item with "solution" in the name (pre‑packaged bundles)
                # 2. Exclude items with "report" in the name (reports are not assessments)
                # 3. Optionally exclude items with empty duration (most reports have empty duration)
                if "solution" in name_lower or "report" in name_lower:
                    continue
                # 4. Also exclude items that have "Assessment and Development Center Exercises" (they are not a single test)
                if "assessment and development center exercises" in name_lower:
                    continue

                filtered.append(item)

            self._items = filtered
            logger.info(f"Loaded {len(self._items)} individual test solutions (filtered from {len(data)} total items)")

        except Exception as e:
            logger.error(f"Failed to load catalog: {e}")
            raise CatalogLoadError(f"Could not load catalog: {e}") from e

    @property
    def items(self) -> List[Dict[str, Any]]:
        return self._items

    def get_by_id(self, entity_id: str) -> Optional[Dict[str, Any]]:
        for item in self._items:
            if item.get("entity_id") == entity_id:
                return item
        return None

    def get_test_type(self, keys: List[str]) -> str:
        mapping = {
            "Knowledge & Skills": "K",
            "Personality & Behavior": "P",
            "Simulations": "S",
            "Ability & Aptitude": "A",
            "Assessment Exercises": "E",
            "Competencies": "C",
            "Biodata & Situational Judgment": "B",
            "Development & 360": "D",
        }
        for key in keys:
            if key in mapping:
                return mapping[key]
        return "K"