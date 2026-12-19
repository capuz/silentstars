---
repo: "checkfu/checkfu"
name: "checkfu"
description: "Open-source alternative to Claude Managed Agents and OpenAI Agents API that runs in your Cloudflare account"
readmeQualityOk: true
url: "https://github.com/checkfu/checkfu"
homepage: "https://checkfu.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["managed-agents", "agents-api", "managed-agents-api", "pi-durable", "agent-platform", "background-agents", "cloud-agents", "durable-agents", "alchemy", "effect"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 54
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-11-21T09:25:35Z"
lastCommitAt: "2026-12-19T09:36:14Z"
lastReleaseAt: "2026-12-17T09:27:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 66
maintainers: ["andyrewlee"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4fe04269421a1aeb0643afa04cbee45e2cc016d9d8cde1028886f4c9427d9e8/checkfu/checkfu"
---

# Checkfu

**Open-source managed agents on Cloudflare Workers, SQLite Durable Objects, and Pi.**

Checkfu is the self-hosted backend for autonomous agents and bots. Deploy it to your Cloudflare account to get durable streaming sessions, persistent repo-backed workspaces, on-demand Linux sandboxes, encrypted Vault credentials, cross-session memory, scheduled and event-driven automations, chat channels, and hard spend limits.

Built on Cloudflare Workers, SQLite Durable Objects, [Pi Durable](https://github.com/earendil-works), [Alchemy](https://alchemy.run), and [Effect](https://effect.website).

## Quickstart

Requires Node.js 22.18+ (or Node 24 / 26+), a Cloudflare Workers Paid account with R2 enabled, and a model provider API key.

```sh
npm install -g checkfu
checkfu deploy
```

`checkfu deploy` signs in to Cloudflare, deploys the stack, prints your API, MCP, and Dashboard URLs, and saves your CLI connection in `~/.config/checkfu`. Export `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, or `OPENROUTER_API_KEY` before deploying, or add a model provider key under **Vaults** in the Dashboard afterward.

Run your first prompt from the terminal:
