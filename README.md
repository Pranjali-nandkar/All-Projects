# Pranjali Nandkar — Project Portfolio (`All-Projects`)

[![GitHub Profile](https://img.shields.io/badge/GitHub-Pranjali--nandkar-181717?logo=github)](https://github.com/Pranjali-nandkar)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Pranjali%20Nandkar-0A66C2?logo=linkedin)](https://www.linkedin.com/in/pranjali-nandkar-94b88731b)

Welcome to **All-Projects** — a centralized, recruiter-friendly portfolio organizing my public **AI / GenAI / RAG**, **Machine Learning**, **Full-Stack Web Development**, **Power BI**, and **Tableau** projects into clean, self-contained directories with source code, datasets, dashboards, screenshots, and documentation.

---

## Table of Contents

- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Project Categories](#project-categories)
  - [1. AI, GenAI & RAG](#1-ai-genai--rag)
  - [2. Machine Learning](#2-machine-learning)
  - [3. Full-Stack Web Development](#3-full-stack-web-development)
  - [4. Power BI Dashboards](#4-power-bi-dashboards)
  - [5. Tableau Dashboards](#5-tableau-dashboards)
  - [6. Data Analytics](#6-data-analytics)
- [Security & Repository Notes](#security--repository-notes)

---

## Technology Stack

![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat&logo=flask&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat&logo=streamlit&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat&logo=pytorch&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=flat&logo=scikit-learn&logoColor=white)
![YOLOv8](https://img.shields.io/badge/YOLOv8-00FFFF?style=flat)
![ChromaDB](https://img.shields.io/badge/ChromaDB-4B8BBE?style=flat)
![Neo4j](https://img.shields.io/badge/Neo4j-008CC1?style=flat&logo=neo4j&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Power BI](https://img.shields.io/badge/Power%20BI-F2C811?style=flat&logo=powerbi&logoColor=black)
![Tableau](https://img.shields.io/badge/Tableau-E97627?style=flat&logo=tableau&logoColor=white)

---

## Repository Structure

```text
All-Projects/
├── AI-GenAI-RAG/
│   ├── agrovision-agriculture/
│   ├── generating-mail/
│   └── multi-pdf-rag-chatbot/
├── Machine-Learning/
│   └── Trader-Performance-vs-Market-Sentiment/
├── Data-Analytics/
│   └── README.md
├── Full-Stack/
│   ├── Food-delivery/
│   ├── food-delivery-mern/
│   ├── login/
│   ├── appforevents/
│   └── internship/
├── PowerBI/
│   └── Amazon-products-Sales-Analysis_powerbi-Dashboard/
├── Tableau/
│   ├── HR-Analytics-Tableau-Dashboard/
│   └── Human-Resources_tableau-Dashboard/
├── .gitignore
└── README.md
```

---

## Project Categories

### 1. AI, GenAI & RAG

| Project | Description | Tech Stack | Source |
|---|---|---|---|
| **[AgroVision AI](AI-GenAI-RAG/agrovision-agriculture/README.md)** | Agricultural decision-support system combining crop recommendation (Random Forest), leaf disease classification (YOLOv8 Nano), soil PDF OCR, weather lookup, and Hybrid RAG (ChromaDB + BM25 + Neo4j + Cross-Encoder reranking + grounded LLM advisory). | Python, Flask, YOLOv8, scikit-learn, ChromaDB, Neo4j, EasyOCR | [GitHub](https://github.com/Pranjali-nandkar/agrovision-agriculture) |
| **[Smart Email Generator](AI-GenAI-RAG/generating-mail/README.md)** | Web app generating structured, ready-to-send emails with subject lines based on selected tone, purpose, and custom context via OpenRouter API. | Node.js, Express, HTML/CSS/JS, OpenRouter API | [GitHub](https://github.com/Pranjali-nandkar/generating-mail) |
| **[Multi-PDF RAG Chatbot](AI-GenAI-RAG/multi-pdf-rag-chatbot/README.md)** | Conversational multi-PDF Q&A application using Gemini embeddings, FAISS vector search, Groq LLM inference, LangChain, and Streamlit with conversation memory. | Python, Streamlit, LangChain, FAISS, Gemini, Groq | [Folder](AI-GenAI-RAG/multi-pdf-rag-chatbot) |

---

### 2. Machine Learning

| Project | Description | Tech Stack | Source |
|---|---|---|---|
| **[Trader Performance vs. Market Sentiment](Machine-Learning/Trader-Performance-vs-Market-Sentiment/README.md)** | Quantitative analysis of Hyperliquid trader behavior across Fear & Greed sentiment regimes, featuring statistical permutation tests, behavioral archetype clustering, next-day profitability classification, and a Streamlit dashboard. | Python, Jupyter, Pandas, Seaborn, scikit-learn, Streamlit | [GitHub](https://github.com/Pranjali-nandkar/Trader-Performance-vs-Market-Sentiment) |

---

### 3. Full-Stack Web Development

| Project | Description | Tech Stack | Source |
|---|---|---|---|
| **[Food Delivery App (MySQL)](Full-Stack/Food-delivery/README.md)** | Full-stack food ordering platform with relational MySQL schema (`foodapp.sql`), JWT authentication, cart context, and restaurant/order management APIs. | React 19, Node.js, Express 5, MySQL, JWT, Axios | [GitHub](https://github.com/Pranjali-nandkar/Food-delivery) |
| **[Food Delivery App (MERN)](Full-Stack/food-delivery-mern/README.md)** | Document-oriented MERN stack food delivery application with Mongoose models, JWT auth, protected routes, and seed scripts. | MongoDB, Express 5, React 19, Node.js, JWT, Axios | [GitHub](https://github.com/Pranjali-nandkar/food-delivery-mern) |
| **[Login & Authentication System](Full-Stack/login/README.md)** | Authentication and account-recovery app with password validation, bcrypt hashing, Nodemailer password reset emails, and Passport Google OAuth setup. | TypeScript, Node.js, Express, MongoDB, Nodemailer, Passport | [GitHub](https://github.com/Pranjali-nandkar/login) |
| **[Events & RSVP App (`appforevents`)](Full-Stack/appforevents/README.md)** | Event listing, creation, RSVP submission, and dashboard summary app backed by Supabase. | Next.js 15, React 19, Tailwind CSS, Supabase | [Folder](Full-Stack/appforevents) |
| **[InternNinja (`internship`)](Full-Stack/internship/README.md)** | Multi-role internship portal with Student, Company, and Admin registration/approval views. | React 19, Vite, React Router DOM, Tailwind CSS | [Folder](Full-Stack/internship) |

---

### 4. Power BI Dashboards

| Project | Description | Tech Stack | Source |
|---|---|---|---|
| **[Amazon Products Sales Analysis](PowerBI/Amazon-products-Sales-Analysis_powerbi-Dashboard/README.md)** | Interactive Power BI dashboard tracking YTD sales ($2.18M+), category revenue leaders, and seasonal trends from combined Amazon sales data. | Power BI (`.pbix`), DAX, Excel | [GitHub](https://github.com/Pranjali-nandkar/Amazon-products-Sales-Analysis_powerbi-Dashboard) |

---

### 5. Tableau Dashboards

| Project | Description | Tech Stack | Source |
|---|---|---|---|
| **[HR Analytics Tableau Dashboard](Tableau/HR-Analytics-Tableau-Dashboard/README.md)** | Packaged Tableau workbook and HR Excel dataset visualizing employee attrition and workforce metrics. | Tableau (`.twbx`), Excel | [GitHub](https://github.com/Pranjali-nandkar/HR-Analytics-Tableau-Dashboard) |
| **[Human Resources Tableau Dashboard](Tableau/Human-Resources_tableau-Dashboard/README.md)** | Tableau Human Resources workbook paired with CSV and Excel workforce datasets and dashboard preview. | Tableau (`.twbx`), CSV, Excel | [GitHub](https://github.com/Pranjali-nandkar/Human-Resources_tableau-Dashboard) |

---

### 6. Data Analytics

See [Data-Analytics/README.md](Data-Analytics/README.md) for cross-links to quantitative analytics ([Trader Performance vs. Market Sentiment](Machine-Learning/Trader-Performance-vs-Market-Sentiment/README.md)), [Power BI](PowerBI/), and [Tableau](Tableau/) dashboards.

---

## Security & Repository Notes

- **Public Repositories Only:** This public portfolio repository contains only public projects; private repositories remain private and excluded from version control.
- **Secrets & Build Artifacts Excluded:** All `.env` files, `node_modules/`, `.venv/`, `__pycache__/`, and local SQLite cache files (`.cache.sqlite`) are excluded; `.env.example` templates are provided instead.
