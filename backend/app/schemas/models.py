from pydantic import BaseModel, Field
from typing import List, Optional

class Experience(BaseModel):
    company: str
    title: str
    rewritten_bullets: List[str]

class KeywordCoverage(BaseModel):
    present: List[str]
    added: List[str]
    missing: List[str]

class RecommendationRequest(BaseModel):
    from_role: str
    template: str

class Meta(BaseModel):
    warnings: List[str] = []

class GenerateResponse(BaseModel):
    headline: str
    about: str
    experiences: List[Experience]
    skills_to_add: List[str]
    keyword_coverage: KeywordCoverage
    recommendation_requests: List[RecommendationRequest]
    content_suggestions: List[str]
    meta: Meta
