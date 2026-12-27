---
repo: "tolboy/telegram-mcp-tdlib"
name: "telegram-mcp-tdlib"
description: "TDLib-powered Telegram MCP server for JVM/Kotlin. Full client access for AI agents."
readmeQualityOk: true
url: "https://github.com/tolboy/telegram-mcp-tdlib"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [95]
topics: ["kotlin", "kotlin-mcp", "mcp", "mcp-telegram", "model-context-protocol", "tdlib", "tdlib-java", "telegram", "telegram-mcp", "telegram-mcp-server"]
stars: 14
forks: 4
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-07-04T20:40:51Z"
lastCommitAt: "2026-12-27T18:23:18Z"
lastReleaseAt: "2026-09-24T09:35:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 51
maintainers: ["tolboy", "berloga006", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dfeacae59c07a3dfee66dbcac454d91522a0f27db0a2769dd7e85c58a4cbd4a/tolboy/telegram-mcp-tdlib"
---

# Telegram MCP Server

**Telegram MCP for real accounts — safe by default, TDLib-powered, production-ready.**

A local-first [Model Context Protocol](https://modelcontextprotocol.io/) server that gives
an AI agent real Telegram-account access without handing it the keys to your account. It
starts read-only, hides write tools until you opt in, and runs over **STDIO** for desktop
clients or **Streamable HTTP** at `/mcp` for managed deployments.

### Why this one?

- **Safe by default** — boots in read-only mode with a small `inbox`/`reader` profile;
  write and quota-consuming tools are *hidden from the model*, not merely blocked, until you
  turn them on.
- **Human approval that does not depend on your client** — destructive tools ask a person
  first: through the MCP host where elicitation exists, otherwise on a single-use loopback
  page this server hosts. Either way the question leaves and the answer returns outside the
  model's turn, so an injected instruction can make the model *request* a ban, not approve one.
