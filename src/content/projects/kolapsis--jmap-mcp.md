---
repo: "kOlapsis/jmap-mcp"
name: "jmap-mcp"
description: "MCP server giving AI assistants OAuth access to JMAP mailboxes (Stalwart and others), zero configuration"
readmeQualityOk: true
url: "https://github.com/kOlapsis/jmap-mcp"
homepage: "https://github.com/kOlapsis/jmap-mcp"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["email", "jmap", "mcp", "mcp-server", "stalwart"]
stars: 5
forks: 5
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-10-23T14:37:20Z"
lastCommitAt: "2026-12-14T09:51:53Z"
lastReleaseAt: "2026-11-18T21:08:27Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 85
maintainers: ["btouchard", "datenzar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/95d87cf8bc76c6c5c34dbf6196734a170a0d46c842215252aaf4d83877d59001/kOlapsis/jmap-mcp"
---

# jmap-mcp

An MCP server that gives an AI assistant (Claude.ai, Claude Code, Claude Desktop or any MCP client)
access to a mailbox hosted on a JMAP server ([RFC 8620](https://www.rfc-editor.org/rfc/rfc8620),
[RFC 8621](https://www.rfc-editor.org/rfc/rfc8621)), first of all [Stalwart](https://stalw.art).

The user gives an email address and signs in on their mail server's own page. Nothing else is
configured: no server URL, no token, no API key.

## Why

- **Sovereignty.** Your mail stays on your server. The bridge is self-hosted, stores no email, and
  keeps only encrypted OAuth tokens.
- **Zero configuration.** The JMAP server is found from the email address (DNS SRV, then
  `/.well-known/jmap`), its OAuth server from standard metadata, and the bridge registers itself
  dynamically. Secrets are generated on first start.
- **Clean OAuth, no token passthrough.** MCP clients get tokens issued by the bridge for the bridge;
  mail-server tokens never leave it, as the
  [MCP authorization spec](https://modelcontextprotocol.io/specification/draft/basic/authorization/security-considerations) requires.
  It works as a Claude.ai custom connector with the Client ID left empty.
