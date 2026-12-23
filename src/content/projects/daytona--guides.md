---
repo: "daytona/guides"
name: "guides"
description: "Runnable example guides for building AI agents and applications with Daytona sandboxes."
readmeQualityOk: true
url: "https://github.com/daytona/guides"
homepage: "https://www.daytona.io/docs/en/guides/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [63, 25]
topics: ["ai-agents", "daytona", "sandbox", "guides"]
stars: 13
forks: 13
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 17
recentReleases: 0
createdAt: "2026-06-26T12:24:06Z"
lastCommitAt: "2026-12-23T10:43:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 81
undervaluedScore: 56
maintainers: ["mislavivanda", "homer-fish", "jamesmurdza"]
openGraphImageUrl: "https://opengraph.githubassets.com/50b65ea267abf4c29563098f531e7fc997fe01af52d1e684f7a9f100c1e4a5c2/daytona/guides"
---

# Daytona Guides

Runnable, self-contained examples showing how to build AI agents, data analysts, model-serving endpoints, and reinforcement-learning workflows on [Daytona](https://www.daytona.io) sandboxes.

Each guide lives in its own folder with its own README, dependencies, and `.env.example`. Most guides also have a step-by-step walkthrough in the [Daytona docs](https://www.daytona.io/docs/en/guides).

## Prerequisites

- A **Daytona account** and **API key** — create one in the [Daytona Dashboard](https://app.daytona.io/dashboard/keys).
- The runtime the guide uses — **Python** or **Node.js**. Minimum versions vary by guide (baseline Python 3.10+ / Node.js 18+, though some need newer, e.g. Python 3.12 or Node.js 22), so check the guide's own README.
- Any provider API keys a given guide needs (OpenAI, Anthropic, Gemini, etc.) — see that guide's README.

## Getting started

```bash
git clone https://github.com/daytona/guides.git
cd guides/<path-to-guide>      # e.g. typescript/openai/codex-sdk

cp .env.example .env           # then fill in your keys
```

Then follow the guide's own README to install dependencies and run it.
