# LinkedIn Profile Optimizer 🚀

An open-source, agentic AI tool that rewrites any LinkedIn profile for maximum recruiter search visibility. The system extracts a candidate's existing profile, combines it with an optional resume and custom steering instructions, and uses autonomous AI agents powered by OpenAI models to generate a fully optimized, copy-paste-ready profile section by section.

## 🎯 The Problem

Recruiters use strict boolean search queries ("Product Manager" AND "Agentic AI" AND "Python") to find candidates. If you don't have the exact keywords naturally embedded across your Headline, About, and Experience sections, you are invisible to the right recruiters—even if you've done the work. 

Most candidates write a generic "About" section and list past duties, missing the surface-area optimization required to rank highly. Paid tools (Jobscan, ResumeWorded) exist, but they are expensive, closed-source, and often store your personal data.

## 💡 The Solution

**LinkedIn Profile Optimizer** fixes this locally and privately. It uses specialized AI agents that act as expert technical recruiters, comparing your current profile against your actual resume to perform a deep gap analysis. They then automatically rewrite your profile to hit the exact keywords recruiters are looking for—without inventing fake experience (hallucinations are actively flagged).

### Key Features
- **One-Click Local Deployment**: Run everything via a single port on your local machine.
- **Agentic Optimization**: Dynamically identifies missing skills and rewrites your bullets to naturally incorporate them.
- **Bring Your Own Resume**: Ground the LLM with your PDF, DOCX, or TXT resume to ensure the generated profile reflects your actual achievements.
- **Custom Steering**: Tell the AI exactly what you want (e.g., *"Target Senior PM roles at Series A AI startups"*).
- **Copy-Paste Ready UI**: A beautiful, glassmorphic UI with 1-click copy buttons for every generated section (Headline, About, Experience, Skills).
- **100% Private**: Your data never leaves your machine (except for the direct API call to OpenAI).

## 🏗 Architecture

The system is built on a modern, high-performance stack:

1. **Frontend (Vite + React + Vanilla CSS)**
   - A single-page application built for speed and aesthetics.
   - Features dynamic, engaging loading states ("Agent is optimizing your headline...") and collapsible results cards.
   - Communicates seamlessly with the backend via relative API routes.

2. **Backend (Python + FastAPI)**
   - **Scraper Service**: Connects to the provided LinkedIn URL and dynamically extracts the raw page text while handling timeouts and basic anti-bot logic.
   - **Parser Service**: Extracts high-fidelity text directly from uploaded PDF resumes.
   - **Agent Orchestration**: 
     - Uses advanced prompt engineering to direct OpenAI models.
     - Agents perform a gap analysis and generate the final structured JSON response.
     - Ensures that the UI receives a highly deterministic, predictable response.

## 🛠 Setup Instructions

### Prerequisites
- Python 3.9+
- Node.js 18+
- An OpenAI API Key

### 1. Clone & Configure
```bash
git clone https://github.com/yourusername/linkedin-optimizer.git
cd linkedin-optimizer

# Create your environment variables
cp .env.example .env
```
Edit `.env` and add your OpenAI API Key:
```env
OPENAI_API_KEY=sk-your-api-key
LLM_MODEL=your-preferred-openai-model
```

### 2. Install Dependencies
```bash
# Setup Backend
python3 -m venv backend/venv
source backend/venv/bin/activate
pip install -r backend/requirements.txt
playwright install chromium

# Setup Frontend
cd frontend
npm install
npm run build
cd ..
```

### 3. Run the Application
The FastAPI server is configured to serve both the backend API and the compiled React frontend simultaneously.

```bash
# From the root of the project
PYTHONPATH=backend backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Navigate to [http://localhost:8000](http://localhost:8000) in your browser!

## ⚠️ Known Limitations
- **LinkedIn Anti-Bot Measures**: LinkedIn actively blocks automated scraping. The built-in Playwright scraper attempts to bypass basic walls, but may still fail on highly restricted profiles. In such cases, the tool is designed to fail gracefully.

## 📄 License
MIT License. Do whatever you want with it!
