---
repo: "tomascupr/operant"
name: "operant"
description: "Self-hosted agents in Slack and Teams on your infra. Per-user OAuth, per-human audit, RBAC, approvals, 2,500+ SaaS tools via Pipedream Connect. MIT-licensed control plane for OpenClaw."
readmeQualityOk: true
url: "https://github.com/tomascupr/operant"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [57, 39]
stars: 50
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-16T07:39:39Z"
lastCommitAt: "2026-12-29T17:36:13Z"
lastReleaseAt: "2026-06-24T21:15:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 27
maintainers: ["tomascupr"]
openGraphImageUrl: "https://opengraph.githubassets.com/93244637b2caa9dbeca721de21620c8ac7b5ccdf3f9b49dbd4a866fd2edeb527/tomascupr/operant"
---

# Operant

**The MIT-licensed, self-hosted control plane for AI agents in Slack and Microsoft Teams: every action runs as the human who asked, not a shared bot, with per-user OAuth to 3,000+ tools.**

> **Microsoft Teams is not supported in this release.** OpenClaw does not accept the
> Teams config Operant generates, so Operant leaves Teams out and serves Slack only.
> Saved Teams settings are kept for when support returns.

Hosted agents — now including Anthropic's
[Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) — put
one shared Claude in your channels that acts for everyone. Every
employee's actions land in the audit log under "the workspace did it."
Operant doesn't. Each person finds the app they need, connects their own
Gmail, Notion, GitHub, Linear, HubSpot, or other Pipedream account, and
asks the agent to work right where they already are, in Slack. The agent calls tools under that human's own connection, and every
session, policy decision, and tool call names the person who triggered it.

## Quickstart

**One command** — pulls the official images, generates fresh secrets, and boots
the whole stack (Postgres + control plane + OpenClaw gateway):
