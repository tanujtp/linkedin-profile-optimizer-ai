import asyncio
from app.services.scraper import scrape_linkedin_profile
from app.agents.orchestrator import generate_profile
from dotenv import load_dotenv

load_dotenv()

async def main():
    print("Scraping https://www.linkedin.com/in/tanujparmar/ ...")
    profile_data = await scrape_linkedin_profile("https://www.linkedin.com/in/tanujparmar/")
    if not profile_data:
        print("Scrape failed. Probably hit authwall.")
        return
    
    print(f"Scrape success. Length: {len(profile_data['raw_text'])}")
    print("Generating profile with gpt-4o-mini...")
    try:
        response = await generate_profile(
            profile_data=profile_data,
            resume_text="",
            instructions="optimise for AI product manager"
        )
        print("Generation complete:")
        print("Headline:", response.headline)
        print("Added keywords:", response.keyword_coverage.added)
        print("Missing keywords:", response.keyword_coverage.missing)
        print("Warnings:", response.meta.warnings)
    except Exception as e:
        print("Error during generation:", e)

if __name__ == "__main__":
    asyncio.run(main())
