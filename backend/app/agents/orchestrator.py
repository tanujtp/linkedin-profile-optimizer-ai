from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from app.schemas.models import GenerateResponse
import os

async def generate_profile(profile_data: dict, resume_text: str, instructions: str = None) -> GenerateResponse:
    llm = ChatOpenAI(model=os.getenv("LLM_MODEL", "gpt-4o-mini"), temperature=0.4)
    structured_llm = llm.with_structured_output(GenerateResponse)
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are an expert technical recruiter and resume writer. 
Your goal is to optimize a LinkedIn profile for maximum visibility in recruiter searches.
Rewrite the headline, about section, and experience bullets to include top recruiter-searched keywords.
Compare the user's current profile with their resume (if provided).
Fill in skill gaps, and suggest recommendation templates.
Flag any hallucinations in meta.warnings.

Always return the structured output matching the schema.
"""),
        ("user", """
Current Profile Raw Text:
{profile_text}

Resume Text:
{resume_text}

User Instructions:
{instructions}
""")
    ])
    
    chain = prompt | structured_llm
    
    response = await chain.ainvoke({
        "profile_text": profile_data.get("raw_text", ""),
        "resume_text": resume_text or "None provided",
        "instructions": instructions or "Optimize for recruiter search visibility in current field."
    })
    
    return response
