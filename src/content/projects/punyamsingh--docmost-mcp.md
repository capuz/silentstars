---
repo: "punyamsingh/docmost-mcp"
name: "docmost-mcp"
description: "MCP server for self-hosted Docmost: let Claude, Cursor and AI agents read, search, create and edit wiki pages in Markdown. No Enterprise API key."
readmeQualityOk: true
url: "https://github.com/punyamsingh/docmost-mcp"
homepage: "https://www.npmjs.com/package/@punyamsingh/docmost-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-agents", "claude", "claude-code", "confluence-alternative", "cursor", "docmost", "documentation", "knowledge-base", "markdown", "mcp"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-10-19T11:00:59Z"
lastCommitAt: "2026-12-01T12:00:55Z"
lastReleaseAt: "2026-11-30T11:00:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 47
maintainers: ["punyamsingh"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8d301cb01ffee75156b2f96cdd877b623c26992144018374fbf0255edc093df/punyamsingh/docmost-mcp"
---

# Docmost MCP server

An MCP server for **self-hosted [Docmost](https://docmost.com)**. Read, search, create and edit wiki pages in Markdown from Claude Code, Claude Desktop, Cursor, VS Code or any other MCP client. Works with the free Community Edition: no Enterprise licence and no API key, just a normal Docmost login.

```bash
claude mcp add docmost --scope user \
  -e DOCMOST_URL=https://docs.example.com \
  -e DOCMOST_EMAIL=you@example.com \
  -e DOCMOST_PASSWORD='your-password' \
  -- npx -y @punyamsingh/docmost-mcp
```

That is all Claude Code needs; config for Claude Desktop, Cursor and VS Code is under [Setup](#setup).

Docmost's official MCP server and API keys are part of its paid Enterprise edition. This server needs neither. It logs in with a normal Docmost account and calls the same API the Docmost web app uses. Since Docmost v0.70 that API accepts and returns Markdown, and the server converts it to and from its editor format.
