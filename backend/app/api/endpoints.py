from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from app.services.scraper import scrape_linkedin_profile
from app.services.parser import parse_resume
from app.agents.orchestrator import generate_profile
from app.schemas.models import GenerateResponse

router = APIRouter()

@router.post("/generate", response_model=GenerateResponse)
async def generate(
    linkedin_url: str = Form(...),
    instructions: Optional[str] = Form(None),
    resume: Optional[UploadFile] = File(None)
):
    try:
        # 1. Scrape profile
        profile_data = await scrape_linkedin_profile(linkedin_url)
        if not profile_data:
            raise HTTPException(status_code=400, detail="profile_inaccessible")
        
        # 2. Parse resume
        resume_text = ""
        if resume:
            resume_content = await resume.read()
            resume_text = parse_resume(resume_content, resume.filename)
            
        # 3. Generate response
        response = await generate_profile(profile_data, resume_text, instructions)
        return response
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
