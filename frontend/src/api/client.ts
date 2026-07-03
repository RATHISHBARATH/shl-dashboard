const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

// ---------------------------------------------------------
// 1. For your AI Chat Assistant (Don't change this!)
// ---------------------------------------------------------
export async function fetchChat(messages: any[]) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    let errorDetail = `HTTP Error ${response.status}`;
    try {
      const errorJson = await response.json();
      if (errorJson.detail) errorDetail = errorJson.detail;
    } catch (_) {
      errorDetail = response.statusText || errorDetail;
    }
    console.error("Chat API Error:", errorDetail);
    throw new Error(errorDetail);
  }

  return response.json();
}

// ---------------------------------------------------------
// 2. For your Main Search Bar (NEW!)
// ---------------------------------------------------------
export async function searchAssessments(query: string) {
  const response = await fetch(`${API_BASE}/api/recommendations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    let errorDetail = `HTTP Error ${response.status}`;
    try {
      const errorJson = await response.json();
      if (errorJson.detail) errorDetail = errorJson.detail;
    } catch (_) {
      errorDetail = response.statusText || errorDetail;
    }
    console.error("Search API Error:", errorDetail);
    throw new Error(errorDetail);
  }

  return response.json();
}