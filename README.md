ALPIX 🌿

An Empathetic AI Companion

ALPIX is a calm, privacy-first AI chatbot designed to support users during emotionally overwhelming moments.
It listens, understands, and responds using a Retrieval-Augmented Generation (RAG) system powered by a local LLM and a human-curated knowledge base.

This project focuses on emotional UX, grounded AI responses, and full-stack AI system design.

✨ What is ALPIX?

ALPIX is not a generic chatbot.

It is:

A temporary calm space

A gentle listener

A knowledge-grounded emotional companion

Users can talk freely without logging in or storing personal data.
All responses are generated locally and grounded in carefully written emotional content.

🧠 How It Works (Architecture)
User (Web UI)
   ↓
React Chat Interface
   ↓
FastAPI Backend
   ↓
RAG System (PDF Knowledge Base + FAISS)
   ↓
Local LLM (OpenHermes / Mistral)
   ↓
Gentle, Human-Like Reply

🔍 Core Features

Empathetic conversational AI

Retrieval-Augmented Generation (RAG)

Single human-written “brain” PDF

Local open-source LLM (no API keys)

Privacy-first (no login, no chat storage)

Calm, Swiss-spring-inspired UI

ChatGPT-style chat interface

🛠️ Tech Stack
Frontend

React (Vite)

JavaScript (ES6+)

HTML5 / CSS3

Custom Chat UI

Firebase Hosting

Backend

Python

FastAPI

REST API

CORS-enabled communication

AI & RAG

Local LLM (OpenHermes / Mistral – GGUF format)

llama-cpp-python

Retrieval-Augmented Generation (RAG)

FAISS Vector Store

Sentence Transformers (Embeddings)

PDF Knowledge Base

LangChain Utilities

📂 Project Structure
ALPIX/
│
├── api.py              # FastAPI backend
├── llm.py              # Local LLM loader
├── kb.py               # RAG logic (PDF search)
├── requirements.txt
│
├── knowledge/
│   └── alpix_brain.pdf # Human-written knowledge base
│
├── models/
│   └── openhermes-*.gguf
│
└── frontend/           # React (Vite) app

🚀 Getting Started
1. Backend Setup
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt


Run backend:

uvicorn api:app --reload


Backend will be available at:

http://127.0.0.1:8000

2. Frontend Setup
cd frontend
npm install
npm run dev


Build for production:

npm run build

3. Hosting (Firebase)
firebase init hosting
firebase deploy

🎯 Design Philosophy

No noisy UI

No robotic language

No data collection

No emotional manipulation

ALPIX is designed to feel safe, quiet, and human.

📌 Key Skills Demonstrated

Retrieval-Augmented Generation (RAG)

Local LLM integration

Prompt engineering

FastAPI backend development

Full-stack AI system design

React chat interface development

Semantic search and embeddings

Firebase deployment

Privacy-first application design

Emotional UX thinking

📜 Disclaimer

ALPIX is not a medical or mental health professional.
It is intended for emotional support and reflection only.

👤 Author

Built with care by Grish Narayanan
🔗 LinkedIn

🌱 Tagline

“ALPIX — a temporary calm when life feels heavy.”
