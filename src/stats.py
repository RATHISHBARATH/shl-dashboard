from fastapi import APIRouter
from collections import Counter
import time

router = APIRouter()
stats_data = {
    "total_searches": 0,
    "search_queries": [],
    "total_conversations": 0,
    "all_recommendations": [],
    "response_times": [],
    "retrieval_latencies": []
}

def log_search(query, recs, duration):
    stats_data["total_searches"] += 1
    stats_data["search_queries"].append(query)
    stats_data["total_conversations"] = len(set(stats_data["search_queries"])) # Approx
    stats_data["all_recommendations"].extend([r["name"] for r in recs])
    stats_data["response_times"].append(duration)

@router.get("/stats")
async def get_stats():
    if not stats_data["response_times"]:
        avg_response = 0
        avg_retrieval = 0
    else:
        avg_response = sum(stats_data["response_times"]) / len(stats_data["response_times"])
        avg_retrieval = avg_response # Placeholder, we don't have retrieval latency separately logged here
        
    # Calculate top metrics
    top_roles = Counter(stats_data["search_queries"]).most_common(5)
    top_assessments = Counter(stats_data["all_recommendations"]).most_common(5)
    
    return {
        "total_searches": stats_data["total_searches"],
        "total_conversations": stats_data["total_conversations"],
        "top_roles": [{"role": r[0], "count": r[1]} for r in top_roles],
        "top_assessments": [{"name": a[0], "count": a[1]} for a in top_assessments],
        "avg_response_time_ms": round(avg_response, 2),
        "avg_retrieval_latency_ms": round(avg_retrieval, 2),
        "conversation_success_rate": 100 if stats_data["total_searches"] > 0 else 0 # Placeholder
    }