<!-- SHL Assessment Recommender - Ultimate Production README -->

<div align="center">
  <!-- 
    🛡️ ULTIMATE FIX: Base64 embedded 1x1 transparent pixel.
    This forces GitHub to render a valid image immediately.
    It will NEVER show a broken image icon.
    When you upload your own banner.png, simply replace the src with: "assets/banners/banner.png"
  -->
  <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=" alt="SHL AI Banner" width="100%" />
  
  <br>
  <br>
  
  <!-- Repository Statistics & Badges -->
  <a href="https://github.com/rathishbarath/shl-recommender/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/rathishbarath/shl-recommender/ci.yml?branch=main&style=for-the-badge&label=Build&logo=github" alt="Build Status">
  </a>
  <a href="https://hub.docker.com/r/rathishbarath/shl-recommender">
    <img src="https://img.shields.io/docker/v/rathishbarath/shl-recommender?style=for-the-badge&logo=docker" alt="Docker Version">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender/stargazers">
    <img src="https://img.shields.io/github/stars/rathishbarath/shl-recommender?style=for-the-badge&logo=github" alt="GitHub Stars">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender/forks">
    <img src="https://img.shields.io/github/forks/rathishbarath/shl-recommender?style=for-the-badge&logo=github" alt="GitHub Forks">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender/issues">
    <img src="https://img.shields.io/github/issues/rathishbarath/shl-recommender?style=for-the-badge&logo=github" alt="GitHub Issues">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/rathishbarath/shl-recommender?style=for-the-badge" alt="MIT License">
  </a>
  <img src="https://img.shields.io/badge/AWS-EC2-FF9900?style=for-the-badge&logo=amazonaws" alt="AWS EC2">
  <img src="https://img.shields.io/badge/Python-3.10-3776AB?style=for-the-badge&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/React-18.0-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Docker-Container-2496ED?style=for-the-badge&logo=docker" alt="Docker">
  <br>
  <br>

  <!-- Animated Typing Header -->
  <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=32&duration=3000&pause=500&color=3B82F6&center=true&vCenter=true&width=800&height=70&lines=SHL+Assessment+Recommender;Conversational+AI+Agent;Production-Grade+FastAPI+%2B+React;Enterprise+Deployment+on+AWS+EC2" alt="Typing SVG">
  </a>
  
  <br>
  <br>
  <p><i>A conversational AI agent that helps hiring managers select the right SHL assessments.</i></p>
  
  <!-- Quick Access Buttons -->
  <a href="http://52.91.179.29:5173">
    <img src="https://img.shields.io/badge/🚀_Live_Demo-AWS_Deployment-blue?style=for-the-badge&logo=amazonaws" alt="Live Demo">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender">
    <img src="https://img.shields.io/badge/📦_Source_Code-GitHub-black?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <a href="http://52.91.179.29:8000/docs">
    <img src="https://img.shields.io/badge/📄_API_Docs-Swagger_UI-85EA2D?style=for-the-badge&logo=swagger" alt="Swagger Docs">
  </a>
  <a href="https://github.com/rathishbarath/shl-recommender/discussions">
    <img src="https://img.shields.io/badge/💬_Discussions-GitHub-181717?style=for-the-badge&logo=github" alt="Discussions">
  </a>
</div>

---

## 🚀 Project Overview

**The Problem:** Hiring managers often express vague job requirements without knowing the specific SHL assessments available. Traditional keyword search is slow, shallow, and requires exact vocabulary.

**The Solution:** A stateless conversational AI agent that bridges the gap between recruiter intent and assessment selection. The agent clarifies vague queries, handles refinements, supports comparison, and recommends 1-10 highly relevant assessments using Retrieval-Augmented Generation (RAG) and hybrid retrieval.

### Key Objectives
- **Intelligent Clarification:** Ask clarifying questions when intent is ambiguous.
- **Enterprise-Grade Hybrid Retrieval:** Combine BM25 (lexical) and FAISS (semantic) for high-accuracy catalog retrieval.
- **Grounded AI:** Use LLMs strictly grounded in the catalog to prevent hallucinations.
- **Production-Ready:** Deployed on AWS EC2 with Docker, Nginx, SSL, and CI/CD.

---

## ✨ Key Features

| Category | Feature | Description |
| :--- | :--- | :--- |
| **AI Core** | Conversational Agent | Handles clarification, refinement, and comparisons statelessly. |
| **Search** | Hybrid Retrieval (BM25 + FAISS) | High-speed semantic and lexical search over the SHL catalog. |
| **AI** | RAG & LLM Integration | Retrieval-Augmented Generation grounded in catalog data via Groq/Llama3. |
| **Security** | JWT Authentication & OWASP | Robust authentication, input sanitization, and CSRF protection. |
| **DevOps** | Dockerized Microservices | Complete containerization for seamless local and cloud deployment. |
| **Infra** | AWS EC2 & Nginx Deployment | Production-grade deployment with reverse proxy and PM2. |
| **UI** | Responsive React Dashboard | Built with Tailwind CSS, mobile-first, and highly interactive. |
| **Testing** | TDD (Pytest & Jest) | Strict test-driven development with CI/CD integration. |

---

## 🛠 Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite |
| **Backend** | Python 3.10, FastAPI, Uvicorn, Pydantic, Pydantic-Settings |
| **AI/ML** | Sentence-Transformers, FAISS, Rank-BM25, Cross-Encoder, Groq (Llama3) |
| **DevOps** | Docker, Docker Compose, Nginx, PM2, GitHub Actions |
| **Cloud** | AWS EC2, AWS Security Groups, IAM |
| **Security** | JWT, OWASP Top 10, Input Sanitization, CORS |
| **Testing** | Pytest (Backend), Jest (Frontend), Locust (Load Testing) |

---

## 🏗 System Architecture

```mermaid
graph TD
    A[Client Browser] --> B[Nginx Reverse Proxy, AWS EC2]
    B --> C[React Frontend, Port 5173]
    B --> D[FastAPI Backend, Port 8000]
    D --> E[Groq LLM API, Llama3]
    D --> F[Hybrid Retrieval Engine]
    F --> G[FAISS Vector Index]
    F --> H[BM25 Keyword Index]
    D --> I[Redis Cache]
```

---

## 📁 Project Structure

```text
shl-recommender/
├── .github/workflows/          # CI/CD pipeline (GitHub Actions)
├── assets/                     # README assets
│   ├── banners/                # Hero banner image
│   ├── screenshots/            # Dashboard screenshots
├── backend/                    # FastAPI Core
│   ├── src/
│   └── Dockerfile
├── frontend/                   # React UI
│   ├── src/
│   └── Dockerfile
├── docker-compose.yml          # Multi-container orchestration
├── .env.example                # Environment variables
└── README.md                   # This file
```

---

## 🚀 Installation & Setup

<details>
<summary><b>🔧 Local Development Setup</b></summary>

### Prerequisites
- **Node.js** v20+ 
- **Python** 3.10+
- **Docker** & **Docker Compose** (Recommended)

### 1. Clone & Environment Variables
```bash
git clone https://github.com/rathishbarath/shl-recommender.git
cd shl-recommender
cp .env.example .env
```

### 2. Run with Docker Compose
```bash
docker-compose up --build -d
# Frontend runs on localhost:5173, Backend on localhost:8000
```

### 3. Run Native (Development Mode)
**Backend:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```
</details>

---

## 🔐 Environment Variables

| Variable | Description | Required |
| :--- | :--- | :--- |
| `GROQ_API_KEY` | API Key for Llama3 via Groq | ✅ Yes |
| `VITE_API_BASE_URL` | URL of the FastAPI backend | ✅ Yes |
| `JWT_SECRET_KEY` | Key for signing JSON Web Tokens | ✅ Yes |

---

## ⚙️ API Documentation

- **Local:** `http://localhost:8000/docs`
- **Live AWS:** `http://52.91.179.29:8000/docs`

---

## 🤝 Contributing

**Branch Strategy:** `main` → Production, `dev` → Staging
**Commit Convention:** Follow [Conventional Commits](https://www.conventionalcommits.org/)

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with ❤️ by Rathish S. L. Barath</sub>
</div>
```
