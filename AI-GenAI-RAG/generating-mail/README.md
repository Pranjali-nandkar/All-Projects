# Smart Email Generator (`generating-mail`)

[![Repository](https://img.shields.io/badge/GitHub-Public%20Repository-blue)](https://github.com/Pranjali-nandkar/generating-mail)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![OpenRouter](https://img.shields.io/badge/LLM-OpenRouter%20API-6E40C9)](https://openrouter.ai/)

## Overview

A lightweight full-stack web application that generates ready-to-send professional or casual emails with a clear subject line using an LLM via the OpenRouter Chat Completions API.

> **Original Repository:** [`Pranjali-nandkar/generating-mail`](https://github.com/Pranjali-nandkar/generating-mail)

---

## Problem Statement

Drafting tailored job applications and follow-up emails from scratch takes repetitive effort. This tool converts a selected tone, purpose, and short user context into a structured, ready-to-send email through a simple browser interface.

---

## Features

- Select email tone (`formal` or `casual`).
- Select email purpose (`job application` or `follow-up`).
- Provide custom context/details via a web form.
- Generates a complete email including a `Subject: ...` line via `POST /api/generate-email`.
- Server-side input validation and environment-based API key handling.

---

## Technologies Used

- **Backend:** Node.js, Express (`express` v5), `dotenv`
- **Frontend:** HTML, CSS, Vanilla JavaScript (`public/index.html`, `public/styles.css`, `public/script.js`)
- **LLM Integration:** OpenRouter Chat Completions API (`https://openrouter.ai/api/v1/chat/completions`, default model `openai/gpt-4o-mini`; `@anthropic-ai/sdk` is also listed in `package.json`)

---

## Implementation Details

- `server.js` — Serves static frontend files from `public/` and exposes `POST /api/generate-email`, validating `tone`, `purpose`, and `details` before calling OpenRouter.
- `public/index.html`, `public/script.js`, `public/styles.css` — Form UI and `fetch` client to display the generated email.
- `.env.example` — Template for `OPENROUTER_API_KEY`, `OPENROUTER_MODEL`, and `PORT`.

---

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   OPENROUTER_MODEL=openai/gpt-4o-mini
   PORT=3000
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   Navigate to `http://localhost:3000`.
