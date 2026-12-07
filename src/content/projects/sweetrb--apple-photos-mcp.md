---
repo: "sweetrb/apple-photos-mcp"
name: "apple-photos-mcp"
description: "MCP server for Apple Photos - query, search, export, and inspect the macOS Photos library via Claude and other AI assistants, plus opt-in album/metadata write tools (read-only by default)"
readmeQualityOk: true
url: "https://github.com/sweetrb/apple-photos-mcp"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [73, 23]
topics: ["apple", "apple-photos", "claude", "macos", "mcp", "model-context-protocol", "osxphotos", "photos", "codex", "applescript"]
stars: 63
forks: 5
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-30T18:14:03Z"
lastCommitAt: "2026-12-07T12:34:50Z"
lastReleaseAt: "2026-07-09T20:20:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 39
maintainers: ["sweetrb", "dependabot[bot]", "evands"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c4020422b95fce0805df199bc05275e4530925f6a6cebc228430e62727afedb/sweetrb/apple-photos-mcp"
---

# Apple Photos MCP Server

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server that enables AI assistants like Claude to query, search, export, and inspect the macOS Apple Photos library — plus opt-in album and metadata write tools — backed by the [osxphotos](https://github.com/RhetTbull/osxphotos) library.

> **Read-only by default.** Out of the box the library is never modified — exports write files to a directory you choose, nothing more. A set of **opt-in [write tools](#write-tools-opt-in)** (albums, titles, descriptions, keywords, favorites, dates, imports — never deletion) unlocks only when you explicitly set `APPLE_PHOTOS_MCP_ENABLE_WRITES=1`; without that flag, 2.x behaves exactly like the read-only 1.x releases.

## What is This?

This server acts as a bridge between AI assistants and Apple Photos. Once configured, you can ask Claude (or any MCP-compatible AI) to:
