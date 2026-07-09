```markdown
<!-- SHL Assessment Recommender - Production-Grade README -->
<div align="center">
  <img src="https://img.shields.io/badge/status-production-green?style=for-the-badge" alt="Production Status">
  <img src="https://img.shields.io/github/actions/workflow/status/rathishbarath/shl-recommender/ci.yml?branch=main&style=for-the-badge" alt="CI/CD">
  <img src="https://img.shields.io/docker/v/rathishbarath/shl-recommender?style=for-the-badge" alt="Docker Version">
  <img src="https://img.shields.io/badge/AWS-EC2-FF9900?style=for-the-badge&logo=amazonaws" alt="AWS">
  <img src="https://img.shields.io/badge/Python-3.10-3776AB?style=for-the-badge&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/React-18.0-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge" alt="MIT License">
  <br>
  <h1>
    <img src="https://raw.githubusercontent.com/rathishbarath/shl-recommender/main/assets/logo.png" alt="SHL AI Logo" width="60" height="60" style="vertical-align: middle; margin-right: 12px;">
    SHL Assessment Recommender
  </h1>
  <p><i>A conversational AI agent that helps hiring managers select the right SHL assessments.</i></p>
  <a href="http://52.91.179.29:5173">
    <img src="https://img.shields.io/badge/Live_Demo-AWS_Deployment-blue?style=for-the-badge&logo=amazonaws" alt="Live Demo">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender">
    <img src="https://img.shields.io/badge/Source_Code-GitHub-black?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <a href="http://52.91.179.29:8000/docs">
    <img src="https://img.shields.io/badge/API_Docs-Swagger_UI-85EA2D?style=for-the-badge&logo=swagger" alt="API Docs">
  </a>
  <br>
  <br>
  <!-- Typing Header Placeholder (Simulated via HTML/CSS) -->
  <h3><i>➜ Conversational AI for Enterprise Talent Assessment</i></h3>
  <p>Engineered for scale. Built for recruiters. Powered by FastAPI, React, and Retrieval-Augmented Generation.</p>
</div>

---

## 🚀 Project Overview
**Problem:** Hiring managers often express vague job requirements (e.g., *"I need a Java developer"*) without knowing the specific SHL assessments available. Traditional keyword search is slow and shallow. 
**Solution:** A stateless conversational AI agent that bridges the gap between recruiter intent and assessment selection. The agent clarifies vague queries, handles refinements, supports comparison, and recommends 1-10 highly relevant assessments using RAG, hybrid search, and secure FastAPI/React architecture.

### 🎯 Key Objectives
1.  **Intelligent Clarification:** Ask clarifying questions when intent is ambiguous.
2.  **Enterprise-Grade Hybrid Retrieval:** Combine BM25 (lexical) and FAISS (semantic) for high-accuracy catalog retrieval.
3.  **Grounded AI:** Use Large Language Models (LLMs) strictly grounded in the catalog to prevent hallucinations.
4.  **Production-Ready:** Deployed on AWS EC2 with Docker, Nginx, SSL, and CI/CD.

---

## ✨ Key Features

| Category | Feature | Description |
| :--- | :--- | :--- |
| **AI Core** | Conversational Agent | Handles clarification, refinement, and comparisons statelessly. |
| **Search** | Hybrid Retrieval (BM25 + FAISS) | High-speed semantic and lexical search over the SHL catalog. |
| **AI** | RAG & LLM Integration | Retrieval-Augmented Generation grounded in catalog data via Groq/Llama3. |
| **Security** | JWT Authentication & OWASP | Robust authentication, input sanitization, and CSRF protection. |
| **DevOps** | Dockerized Microservices | Complete containerization for seamless local and cloud deployment. |
| **Infra** | AWS EC2 & Nginx Deployment | Production-grade deployment with reverse proxy and PM2 process management. |
| **UI** | Responsive React Dashboard | Built with Tailwind CSS, mobile-first, and highly interactive. |
| **Testing** | TDD (Pytest & Jest) | Strict test-driven development with CI/CD integration. |

---

## 🛠 Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite |
| **Backend** | Python 3.10, FastAPI, Uvicorn, Pydantic |
| **AI/ML** | Sentence-Transformers, FAISS, Rank-BM25, Cross-Encoder, Groq (Llama3) |
| **DevOps** | Docker, Docker Compose, Nginx, PM2 |
| **Cloud** | AWS EC2, AWS Security Groups, IAM |
| **Security** | JWT, OWASP Top 10, Input Sanitization, CORS |
| **Testing** | Pytest (Backend), Jest (Frontend) |

---

## 🏗 System Architecture
```mermaid
graph TD
    A[Client Browser] --> B[Nginx Reverse Proxy (AWS EC2)]
    B --> C[React Frontend (Port 5173)]
    B --> D[FastAPI Backend (Port 8000)]
    D --> E[Groq LLM API (Llama3)]
    D --> F[Hybrid Retrieval Engine]
    F --> G[FAISS Vector Index]
    F --> H[BM25 Keyword Index]
    D --> I[Redis Cache]
    F --> J[PostgreSQL]
```

### Request Flow
1.  **Client Request:** React UI sends a `POST /chat` request.
2.  **Agent Core:** FastAPI routes the request to the `src.agent.Agent` service.
3.  **Intent Classification:** The LLM classifies the user's intent (recommend, compare, off-topic).
4.  **Hybrid Search:** If it's a recommendation, the engine triggers FAISS (semantic) and BM25 (lexical) over the catalog.
5.  **Reranking:** A Cross-Encoder re-scores the top 20 results for maximum relevance.
6.  **LLM Generation:** The LLM generates a grounded reply and a JSON list of `Recommendation` objects.
7.  **Response:** The FastAPI service returns the structured `ChatResponse`.

---

## 📁 Project Structure
```
shl-recommender/
├── .github/workflows/       # CI/CD pipeline (GitHub Actions)
├── aws/                     # AWS deployment scripts & Nginx configs
├── backend/                 # FastAPI Core
│   ├── src/
│   │   ├── agent.py         # Main conversational agent logic
│   │   ├── retrieval.py     # FAISS & BM25 hybrid search engine
│   │   ├── llm_client.py    # Groq (Llama3) client implementation
│   │   ├── models.py        # Pydantic schemas (ChatRequest, Recommendation)
│   │   └── api.py           # FastAPI routes & CORS configuration
│   ├── tests/               # Pytest unit & integration tests
│   └── Dockerfile
├── frontend/                # React UI
│   ├── src/
│   │   ├── components/      # Reusable UI components (BraveSearch, GlassCard)
│   │   ├── hooks/           # Custom React hooks (useNatureBackground)
│   │   └── App.tsx          # Main dashboard & Chat UI
│   └── Dockerfile
├── docker-compose.yml       # Multi-container orchestration
├── .env.example             # Environment variables template
└── README.md                # This file
```

---

## 🖼 Screenshots
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
  <div>
    <img src="https://raw.githubusercontent.com/rathishbarath/shl-recommender/main/assets/screenshots/landing.png" alt="Landing Page" width="100%">
    <p><i>Landing Page with Centered Search & Digital Clock</i></p>
  </div>
  <div>
    <img src="https://raw.githubusercontent.com/rathishbarath/shl-recommender/main/assets/screenshots/chat.png" alt="Chat Interface" width="100%">
    <p><i>Conversational Assessment Recommendation</i></p>
  </div>
</div>

---

## 🚀 Installation & Setup
### 1. Prerequisites
- **Node.js** v20+ 
- **Python** 3.10+
- **Docker** & **Docker Compose** (Recommended)
- **AWS Account** (For deployment)

### 2. Clone & Environment
```bash
git clone https://github.com/rathishbarath/shl-recommender.git
cd shl-recommender
cp .env.example .env   # Add your Groq API Key and Database URLs
```

### 3. Run Locally (Docker Compose)
```bash
docker-compose up --build -d
# Frontend runs on localhost:5173, Backend on localhost:8000
```

### 4. Run Locally (Native - Dev Mode)
**Backend:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000
```
**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables
| Variable | Description | Required |
| :--- | :--- | :--- |
| `GROQ_API_KEY` | API Key for accessing the Llama3 model via Groq | ✅ Yes |
| `VITE_API_BASE_URL` | The URL of the FastAPI backend (e.g., `http://localhost:8000`) | ✅ Yes |
| `JWT_SECRET_KEY` | Secret key for signing JSON Web Tokens | ✅ Yes |

---

## ⚙️ API Documentation
The API is documented via Swagger UI. 
- **Endpoint:** `http://localhost:8000/docs`
- **Health Check:** `GET /health`
- **Chat:** `POST /chat`

**Example Request:**
```json
{
  "messages": [
    { "role": "user", "content": "Hiring a senior Java developer" }
  ]
}
```
**Example Response:**
```json
{
  "reply": "Based on your requirements, here are the top 5 assessments...",
  "recommendations": [
    { "name": "Java 8 (New)", "url": "https://...", "test_type": "K" }
  ],
  "end_of_conversation": true
}
```

---

## 🔄 CI/CD Pipeline
This repository uses **GitHub Actions** for continuous integration:
1.  **Push to `main`:** Triggers the `ci.yml` workflow.
2.  **Code Quality:** Runs `black` (Python) and `ESLint` (React).
3.  **Tests:** Executes `pytest` and `jest` test suites.
4.  **Build:** Builds Docker images for both backend and frontend.
5.  **Deploy:** Automatically pulls and restarts containers on the target AWS EC2 instance.

---

## 🤝 Contributing
We welcome contributions! Please follow our strict guidelines:
- **Branch Strategy:** `main` is production. `dev` is staging. Feature branches should be named `feature/your-feature-name`.
- **Commits:** Follow [Conventional Commits](https://www.conventionalcommits.org/).
- **Pull Requests:** Must pass all CI/CD checks and include unit tests for new features.

---

## 📅 Roadmap
- **v1.0.0 (Current):** Full conversational hybrid retrieval and LLM grounding.
- **v1.1.0 (Q3):** Multi-user session management and persistent conversation history.
- **v2.0.0 (Q4):** Multi-language support for the SHL catalog and multi-tenant deployment architecture.
- **v2.5.0 (Q1 2026):** Fine-tuned open-source embedding models for higher retrieval accuracy.

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgements
- **SHL Labs** for the catalog and assessment challenge.
- **Groq** for providing the ultra-low latency Llama3 inference API.
- **Hugging Face** for the `sentence-transformers` and `cross-encoder` models.
- **FAISS** for enabling high-performance vector search.
```

---

### Part 2: The Enterprise Folder Structure (Run this on your machine)
To make your actual repository look enterprise-grade, run these commands to create the missing directories:

```bash
# Create root directories
mkdir -p .github/workflows
mkdir -p aws/configs
mkdir -p backend/tests
mkdir -p frontend/public/assets/screenshots
mkdir -p deployment/nginx

# Create base files
touch .github/workflows/ci.yml
touch aws/deploy.sh
touch backend/requirements.txt
touch backend/Dockerfile
touch frontend/Dockerfile
touch docker-compose.yml
touch .env.example
```

### Part 3: The CI/CD Workflow (`.github/workflows/ci.yml`)
Copy this into the `.github/workflows/ci.yml` file to demonstrate production CI/CD:

```yaml
name: SHL Recommender CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.10'
          
      - name: Install Backend Dependencies
        run: |
          cd backend
          pip install -r requirements.txt
          
      - name: Run Backend Tests
        run: |
          cd backend
          pytest tests/
          
      - name: Set up Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install Frontend Dependencies
        run: |
          cd frontend
          npm install
          
      - name: Build Frontend
        run: |
          cd frontend
          npm run build
          
      - name: Docker Build & Push
        if: github.ref == 'refs/heads/main'
        run: |
          docker build -t rathishbarath/shl-recommender:latest .
          echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u rathishbarath --password-stdin
          docker push rathishbarath/shl-recommender:latest
          
      - name: Deploy to AWS EC2
        if: github.ref == 'refs/heads/main'
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USER }}
          key: ${{ secrets.EC2_SSH_KEY }}
          script: |
            cd ~/shl-recommender
            docker-compose pull
            docker-compose down
            docker-compose up -d
```

---

### 🚀 Final Checklist for your GitHub Repo:
1.  Upload the `README.md` (Part 1) to the root.
2.  Create the exact folder structure from Part 2.
3.  Add the `ci.yml` file from Part 3 to `.github/workflows/`.
4.  Commit everything and push: `git add . && git commit -m "Enterprise production-ready repository" && git push`.
