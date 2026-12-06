---
repo: "Mans230/dsh-llm-cli"
name: "dsh-llm-cli"
description: "DeepSeek Harness model routes served by agent CLIs installed on the host (OpenCode, Grok Build, OpenAI Codex)"
readmeQualityOk: true
url: "https://github.com/Mans230/dsh-llm-cli"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
stars: 38
forks: 11
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-17T13:04:30Z"
lastCommitAt: "2026-12-06T12:22:06Z"
lastReleaseAt: "2026-12-06T12:22:19Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 40
maintainers: ["Mans230", "arrdguez"]
openGraphImageUrl: "https://opengraph.githubassets.com/a42b1266a7a5ad27ec3673d1112f7d39c91361e5fa9f0aaa729ea1dc5d9f5082/Mans230/dsh-llm-cli"
---

# dsh-llm-cli

**Use OpenCode, Grok Build, OpenAI Codex, OMP, and Hermes Agent as model routes in DeepSeek Harness.**
The plugin runs each CLI on the Harness host, streams replies into your session,
and adds a dashboard for token usage, reported costs, and available quotas.

[Quick start](#quick-start) · [Model routes](#model-routes) · [Usage dashboard](#usage-dashboard) · [Configuration](#configuration) · [Access and updates](#access-and-updates) · [Troubleshooting](#troubleshooting) · [Development](#development)

## Quick start

You need an existing [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
profile and **Node.js 20.11 or later**. Use a Web-enabled profile to get the
embedded dashboard. CLI binaries and credentials belong to the account running
Harness, so if Harness runs in a VM, set up the CLIs there.

1. From the Harness profile directory (for example, `~/.dsh/profiles/<name>`),
   install the bundle as an npm dependency. This Git URL requires Git on the host.

   ```sh
   npm install "git+https://github.com/Mans230/dsh-llm-cli.git"
   ```
