---
repo: "Archerui/alice-ctf"
name: "alice-ctf"
description: "AI CTFer: A fully automated AI agent for solving CTF challenges."
readmeQualityOk: true
url: "https://github.com/Archerui/alice-ctf"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai", "ai-agent", "ctf", "ctf-solver", "ctf-tools", "cybersecurity", "llm", "python", "deepseek", "openai"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-11T19:58:00Z"
lastCommitAt: "2027-01-01T11:41:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 34
maintainers: ["Archerui"]
openGraphImageUrl: "https://opengraph.githubassets.com/e35e67f59007bc1787e852c0dc2e8e6c181c17292d3a5e6bfdc954c6289561a5/Archerui/alice-ctf"
---

# A.L.I.C.E.

**A.L.I.C.E.** (*Autonomous LLM Investigation & CTF Engine*, CLI: `alice`) solves
individual CTF challenges using DeepSeek or OpenAI models inside category-based
Docker sandboxes. It supports resumable execution, local evidence-linked memory
and Skill retrieval, batched tool execution, and optional multi-agent
collaboration.

**Contents:** [Quick Start](#quick-start) · [Solving & Cleanup](#solving-and-cleanup) · [Tools, Memory & Skills](#tools-memory-and-skills) · [Durable Execution & Resume](#durable-execution-and-resume) · [Multi-Agent Collaboration](#multi-agent-collaboration) · [Model API Customization](#model-api-customization) · [Docker & Sandbox](#docker-and-sandbox) · [Testing](#testing) · [Q&A](#qa)

---

## Quick Start

**Requirements:** Python 3.13+ (with `venv`), Bash on a Unix-like host, and
Docker Engine. The installer creates the Python environment only; it does not
install Python or Docker.

### 1. Install the CLI

Run once from the repository root:

```bash
bash scripts/install_cli.sh
```

This creates or reuses the repository's `.venv` and installs an `alice` launcher
into `~/.local/bin` (no `source .venv/bin/activate` needed).
