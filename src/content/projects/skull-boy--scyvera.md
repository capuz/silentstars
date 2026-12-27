---
repo: "Skull-boy/scyvera"
name: "scyvera"
description: "The missing governance layer for AI agents.  Declare what your agent can do, what requires  human approval, and what it can never do -  before it runs. Runtime enforced via scyvera,  not just documented."
readmeQualityOk: true
url: "https://github.com/Skull-boy/scyvera"
homepage: "https://skull-boy.github.io/scyvera/"
language: "Python"
languages: ["Python"]
languagePcts: [70]
topics: ["ai-agents", "ai-agents-automation", "automation", "n8n", "open-source", "workflow-automation", "agent-orchestration", "agentic-workflow", "ai-governance", "ai-guardrails"]
stars: 25
forks: 7
openIssues: 3
closedIssues: 9
watchers: 1
contributors: 5
recentReleases: 4
createdAt: "2025-11-30T18:30:01Z"
lastCommitAt: "2026-12-27T15:26:08Z"
lastReleaseAt: "2026-11-18T08:44:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 71
maintainers: ["Skull-boy", "sabamdarif"]
openGraphImageUrl: "https://opengraph.githubassets.com/13d09f6e8622aa7383af5edea66b267fe6c3c79cf1ae2c0f5aab582bb9695f53/Skull-boy/scyvera"
---

# Scyvera

**Set the boundary once. Get it enforced everywhere. Prove it forever.**

Operational contracts for AI agents: what a system can do, what it can access, and what it must never do — enforced at runtime and provable after the fact.

---

MCP and A2A standardize how agents talk to tools and to each other. Scyvera defines the layer above
them: the boundary those agents run inside. The contract is a file — not a prompt — and the same
bytes are enforced by the universal image or by the Python, TypeScript, and Rust packages.

```bash
# any machine with Docker — no Python install, no runtime choice
docker run --rm -v "$PWD:/work:ro" ghcr.io/skull-boy/scyvera:control audit /work

# or use the host CLI
pip install scyvera && scyvera audit .
```
