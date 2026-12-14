# AgroVision AI

[![Repository](https://img.shields.io/badge/GitHub-Public%20Repository-blue)](https://github.com/Pranjali-nandkar/agrovision-agriculture)
[![Python](https://img.shields.io/badge/Python-Flask-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![YOLOv8](https://img.shields.io/badge/Vision-YOLOv8%20Nano-00FFFF)](https://ultralytics.com/)
[![RAG](https://img.shields.io/badge/Retrieval-ChromaDB%20%2B%20BM25%20%2B%20Neo4j-4B8BBE)](https://www.trychroma.com/)

## Overview

**AgroVision AI** is an AI-powered agricultural decision-support application that combines crop recommendation, leaf disease classification, soil-report PDF extraction, live weather lookup, and evidence-grounded agricultural advisory in a single Flask web app and API.

> **Original Repository:** [`Pranjali-nandkar/agrovision-agriculture`](https://github.com/Pranjali-nandkar/agrovision-agriculture)

---

## Problem Statement

Farmers and agricultural advisors often rely on disconnected tools for soil analysis, disease diagnosis, weather context, and agronomic guidance—and generic LLM responses risk hallucinating unverified chemical treatments or dosages. AgroVision AI integrates ML predictions with a multi-source hybrid RAG pipeline and response validation to deliver structured, grounded recommendations.

---

## Features

- **Crop Recommendation (`/api/crop`):** Recommends suitable crops from 7 structured soil and climate features (`N`, `P`, `K`, `temperature`, `humidity`, `ph`, `rainfall`) using a trained Random Forest model (`models/crop_recommendation.joblib`) with fallback handling.
- **Plant Disease Classification (`/api/disease`):** Classifies uploaded leaf images using a trained YOLOv8 Nano classification model (`models/best.pt`).
- **Soil Report PDF Processing (`/api/soil`):** Extracts nutrient and soil parameters from uploaded PDF soil reports via text parsing and OCR (`PyMuPDF` / `EasyOCR`).
- **Weather Integration (`/api/weather`):** Fetches current weather metrics from the Open-Meteo API by latitude and longitude.
- **Hybrid RAG & Grounded Advisory (`/api/retrieval/crag`, `/api/advisory`, `/api/generate`, `/api/analyze`):** Combines ChromaDB vector search, BM25 lexical retrieval, Neo4j knowledge-graph retrieval, cross-encoder reranking (`cross-encoder/ms-marco-MiniLM-L-6-v2`), evidence validation, and multi-provider LLM synthesis (`local` deterministic offline engine, `ollama`, `gemini`, `openrouter`, `groq`, or `mock`).

---

## Model & Evaluation Results

| Component | Reported Result |
|---|---|
| Crop recommendation (`crop_recommendation.joblib`) | 99.09% accuracy; 0.9910 macro F1-score |
| Plant disease classification (`YOLOv8n-cls`) | 75.40% Top-1 accuracy; 99.59% Top-5 accuracy |

*Results reflect the project datasets and experimental setup. The system is a decision-support prototype; predictions should be verified before real-world agricultural use.*

---

## Screenshots & Evaluation Plots

### Dashboard
![AgroVision AI Dashboard](Screenshots/1.png)

### Crop Recommendation
![Crop Recommendation](Screenshots/2.png)

### Plant Disease Classification & Advisory
![Plant Disease Classification and Advisory](Screenshots/3.png)

<details>
<summary>Evaluation & Training Plots (<code>docs/plots/</code>)</summary>

- ![CRAG & Retrieval Evaluation](docs/plots/crag_and_retrieval_evaluation.png)
- ![Crop Models Comparison](docs/plots/crop_models_comparison.png)
- ![Pipeline Latency Breakdown](docs/plots/pipeline_latency_breakdown.png)
- ![YOLO Training Curves](docs/plots/yolo_training_curves.png)

</details>

---

## Technologies Used

- **Backend & Web UI:** Python, Flask, HTML, CSS (`templates/index.html`, `static/style.css`)
- **Machine Learning & Vision:** scikit-learn (Random Forest), Ultralytics YOLOv8 Nano, PyTorch, Pandas, NumPy
- **RAG & Knowledge Base:** ChromaDB, BM25, Neo4j, Sentence-Transformers / Cross-Encoder, LangChain, FAISS
- **LLM Providers:** Local deterministic engine, Ollama, Google Gemini, Groq, OpenRouter
- **Document & External Data:** PyPDF / PyMuPDF, EasyOCR, Open-Meteo API

---

## Implementation Details

- `app.py` — Flask routes (`/`, `/api/crop`, `/api/disease`, `/api/soil`, `/api/weather`, `/api/generate`, `/api/advisory`, `/api/analyze`, `/api/retrieval/crag`).
- `config.py` — Environment configuration, fusion weights (`FUSION_VECTOR_WEIGHT`, `FUSION_BM25_WEIGHT`, `FUSION_GRAPH_WEIGHT`), reranker settings, and CUDA/CPU detection.
- `ml/` — Crop recommendation (`crop_service.py`), YOLO disease prediction (`disease_service.py`), soil PDF extraction (`soil_pdf_service.py`), and weather lookup (`weather_service.py`).
- `ingestion/` & `embeddings/` — PDF knowledge-base extraction, Neo4j graph extraction, ChromaDB sync, and embedding generation.
- `retrieval/reranker/` & `llm/` — Cross-encoder reranker, CRAG retrieval service, multi-provider LLM client (`provider.py`), offline advisory engine (`local_advisory_engine.py`), and response grounding validator (`response_validator.py`).
- `tests/` — Unit and integration tests (`test_groq_provider.py`, `test_offline_advisory.py`, `test_real_groq_integration.py`).
- `Financial_Intelligence_Extractor/` & `Financial_Intelligence_Extractor_Pranjali/` — Additional LLM structured-extraction assignment artifacts preserved from the original repository.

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
   Copy `.env.example` to `.env` and fill in your values (or keep `LLM_PROVIDER=local` to run without external API keys):
   ```bash
   cp .env.example .env
   ```

4. **Run the Flask application:**
   ```bash
   python app.py
   ```
   Open `http://127.0.0.1:5000` in your browser.

5. **Run unit tests (optional):**
   ```bash
   python -m unittest discover -s tests
   ```
