---
repo: "RestDB/codehooks-claude-plugin"
name: "codehooks-claude-plugin"
description: "Claude Code plugin for Codehooks.io serverless backend development"
readmeQualityOk: true
url: "https://github.com/RestDB/codehooks-claude-plugin"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-02-09T14:56:51Z"
lastCommitAt: "2026-12-28T12:15:25Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 30
maintainers: ["canuto"]
openGraphImageUrl: "https://opengraph.githubassets.com/14f22e94eba86ba7e117fe82ac9fcb18857197f01b73edff08146ab0dd342fde/RestDB/codehooks-claude-plugin"
---

# Codehooks Claude Plugin

A Claude Code plugin for building apps, APIs, automations and integrations on [Codehooks.io](https://codehooks.io).

## What it does

The plugin tells Claude Code how to work with Codehooks:

- It reads the current codehooks-js reference with `coho prompt` before writing code, so it doesn't work from memory.
- It creates projects without interactive prompts (`coho create --yes`), and inspects existing ones with `coho doctor` and `coho describe`.
- It deploys with `coho deploy` and checks the result with `coho info --examples`, `coho log` and `coho query`.
- It asks you to set secrets yourself, so the values stay out of the conversation, and to turn on passkey sign-in (the CLI can't do that yet).

The skill activates when the folder has a Codehooks `config.json` (with `name` and `space`), or when you ask to build something on Codehooks.

If you also want the agent to turn on passkey sign-in or ask you for secrets through a link, add the [Codehooks remote MCP](https://codehooks.io/docs/remote-mcp) next to the plugin.

## Prerequisites

```bash
npm install -g codehooks
coho login
```

## Installation

Add the marketplace and install the plugin:
