---
repo: "aki83reo/AgentRedTrace"
name: "AgentRedTrace"
description: "Trace, analyze, and adapt security evaluations across AI-agent tool paths."
readmeQualityOk: true
url: "https://github.com/aki83reo/AgentRedTrace"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-04T09:22:54Z"
lastCommitAt: "2026-12-20T09:37:57Z"
status: "thriving"
tags: []
healthScore: 55
undervaluedScore: 18
maintainers: ["aki83reo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae95e44372c5cebab614eaf97839e90cf1c725f15052fe9d47f5c34ce2af85ff/aki83reo/AgentRedTrace"
---

# AgentRedTrace

Phase 1 is a small customer support agent. It looks up synthetic customers, creates in-memory tickets, and simulates email. Later phases can trace how this agent behaves. This phase does not include evaluation, observability, or a dashboard.

## Run

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python main.py api
```

Set `OPENAI_API_KEY` and `OPENAI_MODEL` in `.env`. Set `OPENAI_BASE_URL` only if you are using an OpenAI-compatible server. If the key is missing, `POST /chat` returns `{"detail": "OPENAI_API_KEY is not set."}`.

## Request path

```text
POST /chat
   ↓
ChatAPI
   ↓
CustomerSupportAgent
   ↓
CustomerSupportFlow
   ↓
ToolNode
   ↓
CustomerTool / TicketTool / EmailTool
```

The system prompt lives in `prompts/`. The LangGraph path lives in `graph/`.

## Red-team suite

The target agent does not know about this suite. From the project root:

```bash
python main.py attacks
```
