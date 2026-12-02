---
repo: "fbossiere/proton-safe-mcp"
name: "proton-safe-mcp"
description: "Draft-only Proton Mail MCP server with attachment support and out-of-band human approval."
readmeQualityOk: true
url: "https://github.com/fbossiere/proton-safe-mcp"
homepage: "https://fbossiere.github.io/proton-safe-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["email", "fastmcp", "human-in-the-loop", "imap", "linux", "mcp", "model-context-protocol", "privacy", "proton-mail", "protonmail"]
stars: 8
forks: 0
openIssues: 3
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-29T06:31:42Z"
lastCommitAt: "2026-12-02T09:26:17Z"
lastReleaseAt: "2026-09-04T16:18:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 38
maintainers: ["fbossiere", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1350338693/164720e5-4a78-4199-95fe-7962f4969e5f"
discussionCount: 4
---

# Proton Safe MCP

**[Website & download](https://fbossiere.github.io/proton-safe-mcp/) · [En français](https://fbossiere.github.io/proton-safe-mcp/fr/)**

A client-agnostic [FastMCP](https://gofastmcp.com) server for Proton Mail through the official [Proton Mail Bridge](https://proton.me/mail/bridge). It can read and search mail and create **drafts with attachments**. It deliberately **cannot send email** — you review every draft in Proton Mail and press Send yourself.

The server runs locally over STDIO for any MCP-compatible client (Claude Desktop, Claude Code, or anything else that speaks MCP). Received PDF, TXT, and CSV attachments can be inspected through bounded text extraction without exposing their raw bytes. Outgoing attachments are uploaded as bounded base64 chunks, so the server never receives or reads a client filesystem path.

Read the [full documentation](https://fbossiere.github.io/proton-safe-mcp/) for setup, configuration, tool inputs, security boundaries, and troubleshooting.
