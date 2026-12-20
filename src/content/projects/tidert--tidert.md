---
repo: "tidert/tidert"
name: "tidert"
description: "The open-source alternative to OpenAI's Assistants API, with your models, on your servers: agent runtime, model gateway, per-user MCP tools, human approvals, traces, evals and cost tracking."
readmeQualityOk: true
url: "https://github.com/tidert/tidert"
homepage: "https://tidert.com"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["agent-runtime", "ai-agents", "evals", "go", "llm", "llm-gateway", "mcp", "multi-agent", "observability", "self-hosted"]
stars: 7
forks: 6
openIssues: 82
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-12-07T23:02:15Z"
lastCommitAt: "2026-12-20T14:53:19Z"
lastReleaseAt: "2026-12-20T05:06:47Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 79
undervaluedScore: 63
maintainers: ["mbathe", "3dw1np"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb9a64f14ebca2b5657332495e062ec1a2f3a5552966d7456e9b3a7ff2c8c4ee/tidert/tidert"
discussionCount: 0
---

---

Everything a team builds today around a framework like LangGraph, delivered as one Go runtime on a plain Linux VM: agents, API and live event stream, durable sessions, end users, MCP tools, human approvals, knowledge base and channels. No Kubernetes, no KVM, no license key in production. Your models, your infra.

Your product exposes its tools over MCP and its users through token exchange; its screens talk to the conversations API. Nothing to build around the engine.

## Quick start

From nothing to a conversation with your own agent in five minutes. You need a model API key (OpenAI here; Anthropic, Ollama or any OpenAI-compatible provider work the same way).

**1. Install.** Linux and macOS:

```bash
curl -fsSL https://get.tidert.dev | bash
export PATH="$HOME/.local/bin:$PATH"
```

Windows, in PowerShell: `iex "& { $(irm https://get.tidert.dev/install.ps1) }"`. From source instead, with Go 1.27+ and `make`: `git clone https://github.com/tidert/tidert.git && cd tidert && make -C runtime build`, which puts `tided` and `tide` in `runtime/bin/`.

**2. Start the runtime** and leave it running. It listens on `127.0.0.1:8000`; check from a second terminal that the CLI reaches it.
