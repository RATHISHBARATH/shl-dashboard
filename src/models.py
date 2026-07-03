# src/models.py
from typing import List, Optional
from pydantic import BaseModel, Field, ConfigDict

# ==========================================
# 1. CHAT MODELS
# ==========================================
class Message(BaseModel):
    role: str = Field(..., pattern="^(user|assistant)$")
    content: str = Field(..., min_length=1)

class ChatRequest(BaseModel):
    messages: List[Message] = Field(..., min_length=1)

class Recommendation(BaseModel):
    name: str = Field(..., min_length=1)
    url: str = Field(..., min_length=1)
    test_type: str = Field(..., pattern="^[KPSEACBD]$")
    duration: Optional[str] = None
    adaptive: Optional[str] = None
    remote: Optional[str] = None
    description: Optional[str] = None
    keys: List[str] = Field(default_factory=list)
    match_score: Optional[int] = None
    reason: Optional[str] = None
    matching_skills: List[str] = Field(default_factory=list)
    required_skills: List[str] = Field(default_factory=list)
    experience_level_alignment: Optional[str] = None
    seniority_alignment: Optional[str] = None

class ChatResponse(BaseModel):
    reply: str = Field(..., min_length=1)
    recommendations: List[Recommendation] = Field(default_factory=list)
    end_of_conversation: bool = Field(False)

# ==========================================
# 2. SEARCH MODELS (FIXES THE IMPORT ERRORS)
# ==========================================
class SearchRequest(BaseModel):
    query: str = Field(..., min_length=1)
    context: Optional[List[Message]] = None

class RecommendationResult(BaseModel):
    id: int
    title: str
    name: str
    role: str
    skills: List[str]
    seniority: str
    years_experience: Optional[int] = None
    category: str
    score: int
    reasons: List[str]

class SearchResponse(BaseModel):
    originalQuery: str
    correctedQuery: Optional[str] = None
    score: Optional[int] = None
    recommendations: List[RecommendationResult]