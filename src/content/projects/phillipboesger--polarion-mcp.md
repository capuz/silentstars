---
repo: "phillipboesger/polarion-mcp"
name: "polarion-mcp"
description: "Open-source MCP server for Siemens Polarion ALM: requirements, LiveDocs, traceability and test management for Claude, ChatGPT, Cursor and Copilot."
readmeQualityOk: true
url: "https://github.com/phillipboesger/polarion-mcp"
homepage: "https://polarion-mcp.boesger.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["claude", "cursor", "mcp", "model-context-protocol", "polarion", "polarion-alm", "requirements-management", "test-management", "typescript", "gemini-cli-extension"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 5
recentReleases: 7
createdAt: "2026-06-13T10:26:39Z"
lastCommitAt: "2026-12-17T10:24:06Z"
lastReleaseAt: "2026-10-26T13:59:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 64
maintainers: ["phillipboesger", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/71e1121eca259767197063642c582df14317dc6ad918dc70443ab60c08ff84b0/phillipboesger/polarion-mcp"
---

# Polarion MCP

**Your Polarion work, one conversation away.**

Find requirements, review documents and prepare test runs through your AI assistant.
An open-source [Model Context Protocol](https://modelcontextprotocol.io) server that exposes **every Polarion REST operation** (304 tools, generated from the current API definition).

[**Connect your assistant**](https://polarion-mcp.boesger.com/#clients) · [Tool catalog](https://github.com/phillipboesger/polarion-mcp/blob/HEAD/src/tools.ts)

- [Is this for you?](#is-this-for-you)
- [Quick start](#quick-start)
- [Your options](#your-options)
- [What is inside](#what-is-inside)
- [Supported clients](#supported-clients)
- [FAQ](#faq)
- [Documentation](#documentation)
- [Feedback and community](#feedback-and-community)
- [License](#license)

OAuth clients can request `polarion:read` for read-only access. The `polarion:write` and legacy `polarion` scopes allow writes subject to server and Polarion permissions.

## Is this for you?

**Yes, if**
