# Multi-PDF Chatbot Using RAG & Streamlit

[![Portfolio](https://img.shields.io/badge/All--Projects-AI--GenAI--RAG-blue)](../../README.md)
[![Python](https://img.shields.io/badge/Python-Streamlit-FF4B4B?logo=streamlit&logoColor=white)](https://streamlit.io/)
[![LangChain](https://img.shields.io/badge/Orchestration-LangChain-1C3C3C)](https://www.langchain.com/)
[![FAISS](https://img.shields.io/badge/Vector%20Store-FAISS-0467DF)](https://github.com/facebookresearch/faiss)
[![Groq](https://img.shields.io/badge/LLM-Groq-F55036)](https://groq.com/)

## Overview

A Retrieval-Augmented Generation (RAG) web application built with **Streamlit**, **LangChain**, **Google Gemini Embeddings**, **FAISS**, and **Groq** (`ChatGroq`) that enables multi-PDF upload, semantic indexing, and conversational question answering with chat history memory.

> **Portfolio Location:** [`All-Projects/AI-GenAI-RAG/multi-pdf-rag-chatbot`](.)

---

## Problem Statement

Searching across multiple lengthy PDF documents manually is slow, and standard chatbots lack grounding in private document sets and lose context across follow-up questions. This app indexes uploaded PDFs into a local FAISS vector store and maintains the last 5 conversation turns so users can ask follow-up questions grounded strictly in retrieved PDF context.

---

## Features

- **Multi-PDF Ingestion:** Extracts text across multiple uploaded PDFs using `pypdf` (`PdfReader`) and splits text into overlapping chunks (`chunk_size=1000`, `chunk_overlap=150`) via `RecursiveCharacterTextSplitter`.
- **Vector Embeddings & Local Storage:** Generates embeddings with `GoogleGenerativeAIEmbeddings` (`models/gemini-embedding-001`, cached via `@st.cache_resource`) and persists the vector index locally in `faiss_index/`.
- **Grounded Conversational QA:** Retrieves the top `k=4` matching chunks from FAISS and prompts `ChatGroq` (default `openai/gpt-oss-120b`, configurable via `GROQ_MODEL`, `temperature=0.3`) with the retrieved context and the last 5 Q&A pairs from `st.session_state.history`.
- **Hallucination Guardrail:** Instructs the assistant to respond `"Answer is not available in the context."` when the answer is not present in the retrieved PDF chunks.
- **Interactive Streamlit UI:** Sidebar PDF uploader and processor, conversational chat display, input clearing, and **Clear Chat History** reset button.

---

## Technologies Used

- **UI Framework:** Streamlit
- **PDF Parsing:** `pypdf`
- **RAG & LLM Orchestration:** `langchain-core`, `langchain-community`, `langchain-text-splitters`, `langchain-classic`
- **Embeddings:** `langchain-google-genai` (`models/gemini-embedding-001`)
- **LLM Inference:** `langchain-groq` (`ChatGroq`)
- **Vector Database:** `faiss-cpu`
- **Environment Management:** `python-dotenv`

---

## Implementation Details

- `app.py` — Complete Streamlit application covering PDF extraction (`get_pdf_text`), chunking (`get_text_chunks`), FAISS indexing (`get_vector_store`), QA chain (`get_conversational_chain`), conversational retrieval (`chat_with_pdf`), and session state memory.
- `requirements.txt` — Python package dependencies.
- `.env.example` — Template for `GROQ_API_KEY`, `GEMINI_API_KEY`, and optional `GROQ_MODEL`.

---

## Setup Instructions

1. **Create and activate a virtual environment:**
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   # macOS/Linux:
   source .venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your API keys:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   # Optional:
   # GROQ_MODEL=openai/gpt-oss-120b
   ```

4. **Run the Streamlit app:**
   ```bash
   streamlit run app.py
   ```
   Open `http://localhost:8501`, upload one or more PDFs in the sidebar, click **Process PDFs**, and ask questions.
