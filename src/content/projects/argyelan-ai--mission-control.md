---
repo: "argyelan-ai/mission-control"
name: "mission-control"
description: "Self-hosted command center for AI agent fleets — create agents, dispatch tasks, watch them ship. FastAPI + Next.js + Docker."
readmeQualityOk: true
url: "https://github.com/argyelan-ai/mission-control"
homepage: "https://argyelan.ai"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [70, 25]
topics: ["agent-orchestration", "ai-agents", "automation", "claude", "docker", "fastapi", "jarvis", "llm", "nextjs", "self-hosted"]
stars: 7
forks: 3
openIssues: 13
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-07-02T17:49:27Z"
lastCommitAt: "2026-12-07T12:26:03Z"
lastReleaseAt: "2026-10-17T13:45:15Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 83
undervaluedScore: 53
maintainers: ["marknx"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1287456484/445c0a38-4889-400a-b853-8d932e6ec047"
discussionCount: 0
---

# Mission Control

**A phone remote for coding agents on your own models —
self-hosted, with approval gates.**

Ask your lead agent from the couch, watch every edit land as a live diff,
answer its questions with a tap — and keep the risky steps behind your
approval. Runs on your hardware, prefers your local models, AGPL —
with a **one-click model recipe for NVIDIA DGX Spark**.

[Spark recipe](#one-click-local-ai-on-dgx-spark) · [Install](#install) · [What it does](#what-it-does) · [Maturity](#what-is-stable-and-what-is-not) ·
[Docs](#docs) · [Roadmap](#where-its-going) · [Community](#community)

## One-click local AI on DGX Spark

Pick a recipe on the **Runtimes** page and click **Install** — the recipe
downloads the weights and sets up its engine while MC shows the live install
log. For two-box recipes MC picks a free second box and wires it in. One
click on **Start** switches a box (or a pair) to another recipe; a switch
lock refuses it while the engine is still serving requests.
