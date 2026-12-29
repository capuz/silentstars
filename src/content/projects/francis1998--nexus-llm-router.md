---
repo: "Francis1998/nexus-llm-router"
name: "nexus-llm-router"
description: "Route OpenAI Chat, Responses and Anthropic Messages through one gateway. Named model groups, per-key budgets, versioned prompts and auditable failover across GPT, Claude, Gemini and Kimi."
readmeQualityOk: true
url: "https://github.com/Francis1998/nexus-llm-router"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cost-optimization", "llm-gateway", "llm-router", "multi-llm", "openai-compatible", "ai-gateway", "anthropic", "fastapi", "gemini", "kimi"]
stars: 124
forks: 35
openIssues: 8
closedIssues: 4
watchers: 25
contributors: 3
recentReleases: 0
createdAt: "2026-06-21T05:44:19Z"
lastCommitAt: "2026-12-29T17:49:54Z"
lastReleaseAt: "2026-07-07T01:51:11Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 27
maintainers: ["Francis1998"]
openGraphImageUrl: "https://opengraph.githubassets.com/723f0d6708b2bb489e4fd84f5736d8f35baad6342c9e16e5f5cff2bde6de2ac2/Francis1998/nexus-llm-router"
---

# nexus-llm-router

  [](https://github.com/Francis1998/nexus-llm-router/actions/workflows/ci.yml)

> Intelligent multi-LLM routing middleware with task-aware model selection, cost optimization, fallback safety, and a drop-in OpenAI-compatible API.

**One endpoint, two tickets, two different models.** Nexus routes OpenAI-compatible requests across GPT, Claude, Gemini and Kimi. The demo below shows why a support FAQ and an engineering escalation go to different models, and why a third draft isn't dispatched at all.

## 60-Second Quickstart

From the repository root with Python 3.11+, run a support shift on a **$0.00105 simulated budget**. The script starts and stops its own loopback HTTP server. No provider keys, `.env`, second terminal or paid calls.

```bash
python -m venv .venv
. .venv/bin/activate
python -m pip install -e ".[dev]"
python scripts/support_budget_demo.py --output demo-runs/support
```
