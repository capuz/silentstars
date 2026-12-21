---
repo: "devxdh/tokrim"
name: "tokrim"
description: "CLI proxy that cuts up to 92% of LLM token waste on remote CLIs and web fetches. Built in Rust."
readmeQualityOk: true
url: "https://github.com/devxdh/tokrim"
homepage: "https://medium.com/@devdhanadiya07/your-ai-agent-is-wasting-90-of-its-tokens-on-gh-and-curl-51e53bbe0d96"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["ai-agents", "cli", "llm", "rust", "token-optimization", "antigravity", "claude", "codex", "cost-reduction", "groq"]
stars: 42
forks: 4
openIssues: 0
closedIssues: 23
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-10T13:45:12Z"
lastCommitAt: "2026-12-21T14:39:05Z"
lastReleaseAt: "2026-12-18T09:31:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 48
maintainers: ["devxdh", "github-actions[bot]", "DKAnord"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2ff835b7a3c31db0af974a16152858cdf3a7b558aa5439f5aca23e6958740d4/devxdh/tokrim"
discussionCount: 0
---

A small local tool that trims long terminal output so your AI sessions last longer and cost less.

Coding agents waste your token limit on passing tests, repeated compiler errors, bot comments, and raw web pages. **tokrim** (`tkr`) sits in front of 40 common tools, strips the clutter on your machine, and keeps what your agent actually needs: errors, line numbers, code, diffs, and valid JSON.

No account. No proxy server. No extra AI calls. No telemetry. Pure MIT.

---

## Proof, not promises

We tested `tkr` head-to-head against both bare commands (`raw`) and `rtk` on real tasks and real command output:

| 16 real coding tasks (Gemini API) | Total API Tokens | Cut-off Outputs | Repeated Calls | Accuracy |
| :--- | ---: | ---: | ---: | ---: |
| `raw` (no tool) | 332,179 (baseline) | 14 | 5 | 36/43 |
| `rtk 1.3.0` | 385,186 (16.0% worse) | 12 | 14 | 35/43 |
| **`tkr`** | **176,106 (47.0% saved)** | **0** | **1** | **38/43** |
