# Agents Dashboard — Multi-Agent Orchestration & Chat UI

A full-stack AI agent control center built with **React + Vite** on the frontend and **FastAPI + Google Antigravity SDK** on the backend.

## Problem & Solution
Running specialized AI workflows from the terminal makes it hard for teams or non-technical users to discover, trigger, and monitor agents. **Agents Dashboard** provides a unified web interface where users can browse specialized agents (such as a Google Classroom Materials Downloader and a Visual Notes PDF Generator), upload context, and chat with local AI agents in real time through a FastAPI backend.

## Key Features
- **Agent Directory & Cards:** Browse available specialized AI agents and launch tasks from a clean dashboard.
- **Interactive Chat Window:** Real-time conversational interface wired to `POST /chat` for executing agent workflows.
- **File / Context Upload Modal:** Attach documents or inputs directly from the UI.
- **FastAPI Agent Runtime:** Asynchronous Python backend powered by `google-antigravity` (`Agent`, `LocalAgentConfig`, `CapabilitiesConfig`) with extensible system prompts.

## Tech Stack
- **Frontend:** React 19, Vite, Lucide Icons
- **Backend:** Python, FastAPI, Uvicorn, Pydantic, Google Antigravity SDK

## Getting Started

### 1. Start the Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend
```bash
npm install
npm run dev
```

## Screenshots
> _Add 2–3 screenshots or a short GIF of the Agent Dashboard and Chat Window here._
