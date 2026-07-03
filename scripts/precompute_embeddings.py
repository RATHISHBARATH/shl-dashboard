#!/usr/bin/env python3
"""Precompute embeddings and save FAISS index for faster startup."""

import json
from pathlib import Path
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

CATALOG_PATH = "data/catalog.json"
EMBEDDINGS_PATH = "data/embeddings.faiss"
MODEL_NAME = "all-MiniLM-L6-v2"

def main():
    print("Loading catalog...")
    with open(CATALOG_PATH) as f:
        catalog = json.load(f)

    texts = []
    for item in catalog:
        if isinstance(item.get("keys"), str):
            item["keys"] = [item["keys"]]
        if isinstance(item.get("job_levels"), str):
            item["job_levels"] = [item["job_levels"]]
        if not item.get("description"):
            item["description"] = ""
        text = f"{item['name']} {item['description']} {' '.join(item.get('keys', []))} {' '.join(item.get('job_levels', []))}"
        texts.append(text)

    print("Generating embeddings...")
    model = SentenceTransformer(MODEL_NAME)
    embeddings = model.encode(texts, show_progress_bar=True)
    embeddings = embeddings / np.linalg.norm(embeddings, axis=1, keepdims=True)
    embeddings = embeddings.astype(np.float32)

    dim = embeddings.shape[1]
    index = faiss.IndexFlatIP(dim)
    index.add(embeddings)

    faiss.write_index(index, EMBEDDINGS_PATH)
    print(f"Saved index to {EMBEDDINGS_PATH}")

if __name__ == "__main__":
    main()