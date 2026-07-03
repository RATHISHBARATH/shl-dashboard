# src/retrieval.py
import re
import numpy as np
import faiss
from typing import List, Dict, Any, Optional
from loguru import logger
from rank_bm25 import BM25Okapi
from src.catalog import CatalogRepository
from src.embedding import EmbeddingModel
from src.exceptions import RetrievalError
from src.config import get_settings

settings = get_settings()

class RetrievalEngine:
    LEVEL_MAP = {
        "entry": ["Entry-Level", "Graduate"],
        "mid": ["Mid-Professional", "Professional Individual Contributor"],
        "senior": ["Mid-Professional", "Professional Individual Contributor", "Manager", "Director", "Executive"],
        "executive": ["Executive", "Director"],
    }

    def __init__(self, catalog: CatalogRepository, embedding_model: EmbeddingModel):
        self.catalog = catalog
        self.model = embedding_model
        self.index = None
        self.bm25 = None
        self.item_ids: List[str] = []
        self.vocab = set()
        self._build_index()

    def _build_index(self) -> None:
        items = self.catalog.items
        if not items:
            raise RetrievalError("Catalog is empty")
        
        # Prepare text corpus for BM25
        corpus = []
        for item in items:
            text = f"{item.get('name', '')} {item.get('description', '')} {' '.join(item.get('keys', []))} {' '.join(item.get('job_levels', []))}"
            corpus.append(text)
            # Build vocab for spell correction
            self.vocab.update(text.lower().split())

        # FAISS Semantic Index
        embeddings = self.model.encode(corpus)
        self.item_ids = [item["entity_id"] for item in items]
        dim = embeddings.shape[1]
        index = faiss.IndexFlatIP(dim)
        index.add(embeddings)
        self.index = index

        # BM25 Sparse Index
        tokenized_corpus = [doc.split() for doc in corpus]
        self.bm25 = BM25Okapi(tokenized_corpus)
        
        logger.info(f"Built FAISS & BM25 hybrid index with {len(items)} items")

    def _correct_spelling(self, query: str) -> str:
        """Lightweight spell correction using Levenshtein distance."""
        def levenshtein(a, b):
            if len(a) < len(b): return levenshtein(b, a)
            if len(b) == 0: return len(a)
            prev = range(len(b) + 1)
            for i, c1 in enumerate(a):
                curr = [i + 1]
                for j, c2 in enumerate(b):
                    insertions = prev[j + 1] + 1
                    deletions = curr[j] + 1
                    substitutions = prev[j] + (c1 != c2)
                    curr.append(min(insertions, deletions, substitutions))
                prev = curr
            return prev[-1]

        words = query.split()
        corrected_words = []
        for w in words:
            lower_w = w.lower()
            if lower_w in self.vocab:
                corrected_words.append(w)
            else:
                # Find closest word in vocab with distance <= 2
                best_match = w
                best_dist = 3
                for vocab_w in self.vocab:
                    dist = levenshtein(lower_w, vocab_w)
                    if dist < best_dist:
                        best_dist = dist
                        best_match = vocab_w
                corrected_words.append(best_match.capitalize() if best_match != w else w)
        return " ".join(corrected_words)

    def search(self, query: str, level: Optional[str] = None, test_types: Optional[List[str]] = None) -> List[Dict]:
        if not query.strip() or self.index is None or self.bm25 is None:
            return []

        # 1. Spell Correction
        corrected_query = self._correct_spelling(query)
        if corrected_query != query:
            logger.info(f"Spell correction: '{query}' -> '{corrected_query}'")
        
        # 2. Dense Retrieval (FAISS)
        q_emb = self.model.encode([corrected_query])
        dense_scores, dense_indices = self.index.search(q_emb, settings.top_k_retrieval)

        # 3. Sparse Retrieval (BM25)
        tokenized_query = corrected_query.split()
        bm25_scores = self.bm25.get_scores(tokenized_query)
        bm25_indices = np.argsort(bm25_scores)[::-1][:settings.top_k_retrieval]

        # 4. Reciprocal Rank Fusion (RRF)
        rrf_scores = {}
        K = 60
        for rank, idx in enumerate(dense_indices[0]):
            rrf_scores[idx] = rrf_scores.get(idx, 0) + 1 / (rank + K)
        for rank, idx in enumerate(bm25_indices):
            rrf_scores[idx] = rrf_scores.get(idx, 0) + 1 / (rank + K)

        # Sort by combined RRF score
        candidates = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)[:20]

        # 5. Hybrid Scoring
        scored_results = []
        for idx, rrf_score in candidates:
            item = self.catalog.items[idx]
            # Calculate lexical score
            lexical_score, reasons = self._score_item(corrected_query, level, item)
            
            # --- CRITICAL FIX: Multiply RRF score by 100 (so it doesn't become 0 when converting to int) ---
            final_score = int(lexical_score + (rrf_score * 100))
            
            # Ensure we keep the item if there is ANY score (lexical or semantic)
            if final_score > 0 or lexical_score > 0:
                scored_results.append({
                    "entity_id": item.get("entity_id"),
                    "name": item.get("name", "Unknown"),
                    "link": item.get("link", ""),
                    "keys": item.get("keys", []),
                    "job_levels": item.get("job_levels", []),
                    "duration": item.get("duration"),
                    "adaptive": item.get("adaptive"),
                    "remote_testing": item.get("remote_testing"),
                    "description": item.get("description", ""),
                    "score": min(100, final_score),
                    "reasons": reasons
                })

        scored_results.sort(key=lambda x: x["score"], reverse=True)
        return scored_results[:settings.max_recommendations]

    def _score_item(self, query: str, level: str, item: Dict) -> tuple[int, List[str]]:
        score = 0
        reasons = []
        query_lower = query.lower()
        query_words = query_lower.split()

        # 1. Role Alignment (Title/Description)
        name_lower = item.get("name", "").lower()
        desc_lower = item.get("description", "").lower()
        
        if any(word in name_lower for word in query_words):
            score += 15
            reasons.append("Name matches keywords")
        if any(word in desc_lower for word in query_words):
            score += 10
            reasons.append("Description matches keywords")

        # 2. Skills/Keys Alignment
        keys = item.get("keys", [])
        matched_keys = [k for k in keys if any(word in k.lower() for word in query_words)]
        if matched_keys:
            score += min(25, len(matched_keys) * 5)
            reasons.append(f"Matched keys: {', '.join(matched_keys[:3])}")

        # 3. Seniority Alignment
        job_levels = item.get("job_levels", [])
        if level and job_levels:
            allowed = []
            for k, vals in self.LEVEL_MAP.items():
                if k in level.lower():
                    allowed.extend(vals)
            if allowed and any(lvl in allowed for lvl in job_levels):
                score += 25
                reasons.append("Seniority matches")

        return min(100, score), reasons