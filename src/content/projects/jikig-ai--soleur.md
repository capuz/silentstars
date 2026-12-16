---
repo: "jikig-ai/soleur"
name: "soleur"
description: "The Company-as-a-Service platform. Build, ship, and scale -- powered by AI teams. Starting with AI Engineering Department"
readmeQualityOk: true
url: "https://github.com/jikig-ai/soleur"
homepage: "https://soleur.ai"
language: "Shell"
languages: ["Shell", "TypeScript"]
languagePcts: [57, 35]
topics: ["agentic-engineering", "ai-orchestration", "bring-your-own-model", "claude-code-plugin", "solopreneur", "company-as-a-service", "ai-agents", "automation", "claude", "claude-code"]
stars: 23
forks: 5
openIssues: 2482
closedIssues: 6085
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-01-27T18:01:22Z"
lastCommitAt: "2026-12-16T00:08:00Z"
lastReleaseAt: "2026-02-14T12:38:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 58
maintainers: ["deruelle", "soleur-ai[bot]", "soleur-infra[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f8302f2f624255ba65c04b92f33b8cafff00a8b0b268a01ea47d017d167068b/jikig-ai/soleur"
fundingLinks: ["GITHUB:https://github.com/jikig-ai"]
discussionCount: 0
---

# soleur

Your AI Engineering Department: the technical co-founder you never had to hire, an AI CTO and AI engineering team that ships, operates and maintains your SaaS, while you approve every production release through a pull request in your own GitHub repository. Hand-picked beta for SaaS founders: [apply as a Beta Tester](https://soleur.ai/pricing/#apply).

This repository holds the self-hosted Soleur plugin, the developer path: free and source-available under BSL 1.1, running in your own coding harness (Claude Code, Grok Build, Codex, Devin CLI, or OpenCode), with you paying your own model usage.

## What is Soleur?

Soleur's self-hosted plugin bundles **70 agents**, **4 commands**, and **114 skills** — led by engineering workflows with optional specialists across other company functions — compounding your project knowledge with every session.

## Installation

**Devin CLI:**

```bash
devin plugins install jikig-ai/soleur#plugins/soleur -y
```

Start a Devin session and use `/soleur:go <what you want to do>`. Use `-y` to skip the confirmation prompt. If the install hangs or fails, clone the repository and run `bash scripts/setup-devin.sh` to install from the local checkout.
