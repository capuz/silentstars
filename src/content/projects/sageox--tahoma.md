---
repo: "sageox/tahoma"
name: "tahoma"
description: "Persistent AI coworkers in Slack: any harness (Claude Code, Codex, opencode, any ACP agent) in any sandbox, durable on Postgres"
readmeQualityOk: true
url: "https://github.com/sageox/tahoma"
homepage: "https://sageox.ai/open-source/projects"
language: "Go"
languages: ["Go"]
languagePcts: [75]
topics: ["acp", "agents", "claude-code", "codex", "persistent", "slack", "antigravity", "opencode"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-12T22:41:45Z"
lastCommitAt: "2026-12-22T20:23:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 49
maintainers: ["shrimalmadhur", "lpavel", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/21d3cf59138259b24659299a635c2f7c58deac45f6b167655c0557eecdc2b3f7/sageox/tahoma"
---

# Tahoma

> **Warning**
>
> **Tahoma is alpha software.** Features and configuration may change between releases.

AI coworkers that live in Slack. A coworker is a named agent with a Slack bot, instructions,
memory and a sandbox of its own. Tahoma runs it with **any harness** (Claude Code, Codex,
OpenCode, or any Agent Client Protocol agent) in **any sandbox** (Docker, E2B, Nitro, Daytona,
or a computer of yours), keeps its workspace and memory across turns and crashes, runs it on
schedules, records its coding sessions to [SageOx](https://sageox.ai) as itself, and shows
everything it does in a dashboard.

The main bot is called **Tahoma** by default. Set [`TAHOMA_ROOT_NAME`](https://github.com/sageox/tahoma/blob/HEAD/docs/configuration.md) before generating its Slack manifest to choose another name.

One Go binary and one Postgres database; run as many Tahoma processes as you like against it. Design and the reasoning behind it:
[`docs/design.md`](https://github.com/sageox/tahoma/blob/HEAD/docs/design.md). Research it was built on: [`docs/research/`](https://github.com/sageox/tahoma/blob/HEAD/docs/research/).
