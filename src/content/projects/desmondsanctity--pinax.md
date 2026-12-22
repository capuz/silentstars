---
repo: "DesmondSanctity/pinax"
name: "pinax"
description: "Pinax is a small Go CLI that crawls a public documentation site, indexes its structure, and exposes it to any Model Context Protocol client as four focused tools."
readmeQualityOk: true
url: "https://github.com/DesmondSanctity/pinax"
homepage: "https://pinax.dev"
language: "Go"
languages: ["Go"]
languagePcts: [76]
topics: ["agents", "cli", "documentation", "golang", "llm", "mcp", "model-context-protocol"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-05T11:46:11Z"
lastCommitAt: "2026-12-22T12:48:31Z"
lastReleaseAt: "2026-12-22T02:03:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 50
maintainers: ["DesmondSanctity"]
openGraphImageUrl: "https://opengraph.githubassets.com/eec78cd1ef595db37bbb832ee809f59d82cbda924e2af52b1ec5a1d82060b055/DesmondSanctity/pinax"
---

# Pinax

> Turn any documentation site into a local MCP server.

**Live site:** [pinax.dev](https://pinax.dev) · **What's new:** [changelog](https://github.com/DesmondSanctity/pinax/blob/HEAD/CHANGELOG.md)

Pinax is a small Go CLI that crawls a public documentation site, indexes its
text, and exposes it to any [Model Context Protocol](https://modelcontextprotocol.io)
client (Claude Code, Cursor, OpenCode, Copilot, custom agents) as six focused
tools. **Search locally, read live:** searches run against a text index
on your machine, and the page your agent then reads is fetched from the docs
site. No embeddings and no cloud. Run `pinax refresh` to update the index.

## Why

Coding agents hallucinate deprecated APIs because their training data has a
cutoff. Pinax gives the agent a live window into the docs the developer is
actually targeting today.
