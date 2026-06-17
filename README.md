# SuperUserz 🚀

**Democratizing High-Quality Training Content for Enterprise**

SuperUserz is an AI-powered video generation platform specifically designed to solve the **"Corporate Learning Lag"**. We turn dense compliance PDFs and training documentation into professional, high-retention explainer videos in minutes, not months.

![SuperUserz Banner](https://via.placeholder.com/1200x400/0A0A0A/FFFFFF?text=SuperUserz+|+Enterprise+L%26D+AI)

---

## 📉 The Problem: The Corporate Learning Lag

L&D Managers at Fortune 500s face a critical bottleneck when training 10,000+ employees on changing regulations or products:

*   **Cost**: Traditional training video production costs **$1,000+ per minute**.
*   **Speed**: Updates take weeks. By the time a video is ready, the information is often outdated.
*   **Engagement**: Text-based PDFs have near-zero engagement; employees just click 'Next' without reading.

Companies are spending millions to create content that is expensive to make and boring to watch.

## ✨ The Solution

**Professional Training Videos. Created in Minutes, Not Months.**

SuperUserz treats video as code, allowing L&D teams to generate, review, and scale video production instantly.

*   **Script-to-Scene**: AI instantly converts compliance PDFs into engaging explainer/whiteboard videos.
*   **Instant Edits**: Policy changed? Just edit the text line, and the video regenerates. No reshoots.
*   **Consistent Quality**: Brand-aligned visuals every time, optimized for instructional design.

### Value Proposition
*   **Agency Cost**: ~$5,000 & 1 week per module.
*   **SuperUserz**: ~$250 & 2 hours per module.
*   **Result**: **50% Cheaper. 20x Faster.**

---

## 🤖 Responsible AI Impact Statement

**Models & Architecture**
Our platform utilizes a compound AI system. We employ Large Language Models (e.g., Gemini 1.5 Pro) for high-context script summarization and instructional design formatting. For visual generation, we utilize fine-tuned diffusion models optimized for "corporate-safe" vector and whiteboard styles to ensure clarity over artistic hallucination.

**Data Provenance & Licenses**
We strictly adhere to enterprise safety. Our base models are commercially licensed. We do *not* train on customer data without explicit opt-in. All generated assets are verified against a safe-list to ensure no copyright infringement of known IP. Customer proprietary data (e.g., internal policy PDFs) is processed via ephemeral instances and is never retained for model training.

**Hallucinations & Mitigation**
In L&D, accuracy is non-negotiable. To mitigate hallucinations:
1.  **Source Grounding**: The AI is constrained to generate scripts *only* from the uploaded source material (RAG architecture).
2.  **Human-in-the-Loop**: A "Review Mode" highlights any statistic or claim in the script that does not have a direct citation in the source PDF.
3.  **Visual Consistency**: We use seeded generation to ensure characters do not "morph" between frames.

**Expected Outcomes**
By automating the mechanical aspects of production, we free L&D professionals to focus on curriculum strategy rather than video editing, reducing the time-to-competence for new employees by 40%.

---

## 🛠️ Tech Approach: Generative Pipeline

We bridge the gap between "cheap AI" and "professional agency" using a deterministic rendering engine.

1.  **Input Processing**: LLMs parse dense corporate PDFs into engaging, scene-by-scene scripts.
2.  **Asset Generation**: Generative Image Models create custom assets (characters, charts) suitable for corporate environments.
3.  **Assembly**: Automated engine (Remotion) stitches voiceover (TTS), assets, and animation timing into a final React-based render.

### Tech Stack
*   **Frontend**: React, Vite, TypeScript
*   **Backend**: Node.js, Express, MongoDB
*   **Video Engine**: [Remotion](https://www.remotion.dev/)
*   **Infrastructure**: Docker, Coolify

---

## 🗺️ Roadmap: The Future of Corporate Knowledge

*   **Current Status**: MVP live; capable of generating 2-minute explainer videos.
*   **Q3 2026**: Integration with major LMS platforms (Cornerstone, Workday) for SCORM compliance.
*   **Q4 2026**: Interactive quizzes and "Branching Scenarios" (Choose your own adventure training).

---

## 🚀 Quick Start (Developers)

### Option 1: Docker (Recommended)
```bash
# 1. Setup env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 2. Run
docker-compose up --build
```
Access at `http://localhost:80`.

### Option 2: Local Development
**Backend** (`localhost:5000`):
```bash
cd backend && npm install && npm run dev
```

**Frontend** (`localhost:5173`):
```bash
cd frontend && npm install && npm run dev
```

**Video Engine**:
```bash
cd video-engine && npm install && npm start
```

---
*Submitted for Hackathon 2026*
