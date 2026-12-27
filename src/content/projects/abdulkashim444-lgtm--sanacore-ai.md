---
repo: "abdulkashim444-lgtm/SanaCore-AI"
name: "SanaCore-AI"
description: "🚀 SanaCore AI is a modern AI assistant built with React, TypeScript, and Vite, delivering intelligent conversations, real-time responses, Markdown support, responsive UI, secure chat management, and a premium ChatGPT-inspired experience. Designed for speed, scalability, and seamless AI interactions. 🧠✨"
readmeQualityOk: true
url: "https://github.com/abdulkashim444-lgtm/SanaCore-AI"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-29T12:32:00Z"
lastCommitAt: "2026-12-27T07:49:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 20
maintainers: ["abdulkashim444-lgtm"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b6d20ef9092000b093715c5253e2baad9d2adc8cd30508ec959c09314084588/abdulkashim444-lgtm/SanaCore-AI"
---

# SanaCore AI

A basic question-answering chat assistant — built to answer everyday human
questions in a clean chat UI.

**Live:** https://sanacore-ai.vercel.app

Learning prototype, not an enterprise
platform: there is no database, auth/RBAC, or SaaS layer in this repo.

## What is in this repo

- **Frontend** — React + TypeScript + TanStack Start chat UI in `src/`
  (routes, sidebar, chat window, markdown rendering, model picker).
- **Backend** — TanStack Start server route `src/routes/api/chat.ts`, which
  streams responses from an AI gateway (`src/lib/ai-gateway.server.ts`).
  Allowed models are an allowlist in that file (Gemini/GPT variants via the
  gateway).
- A gateway API key is required for answers: set `AI_GATEWAY_API_KEY` in
  `.env` (locally) or in your deployment's environment variables. Without
  it, `/api/chat` returns an honest `500 Missing AI_GATEWAY_API_KEY` error —
  no fake AI answers are generated.

## Run locally

```bash
npm install
cp .env.example .env   # then set AI_GATEWAY_API_KEY in .env for real answers
npm run dev
```

Open the printed localhost URL. `npm run build` produces a production
build (Nitro, Vercel preset).
