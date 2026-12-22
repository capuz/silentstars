---
repo: "RestDB/codehooks-mcp-server"
name: "codehooks-mcp-server"
description: "Deprecated: use the Codehooks remote MCP at https://mcp.codehooks.io/mcp (no install, sign in with your Codehooks account)"
readmeQualityOk: true
url: "https://github.com/RestDB/codehooks-mcp-server"
homepage: "https://codehooks.io/docs/remote-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 11
forks: 1
openIssues: 3
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2025-05-02T10:05:20Z"
lastCommitAt: "2026-12-22T10:38:01Z"
lastReleaseAt: "2025-06-24T20:43:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 41
maintainers: ["canuto"]
openGraphImageUrl: "https://opengraph.githubassets.com/92b611309db225b0fed24192e3f4b367b74d0e45f44c3fd9268511cc5a38a7cf/RestDB/codehooks-mcp-server"
---

# Codehooks.io MCP Server

> **Warning**
>
> **Deprecated: use the Codehooks remote MCP instead.** This local server is no longer developed. The [remote MCP](https://codehooks.io/docs/remote-mcp) at `https://mcp.codehooks.io/mcp` takes its place: nothing to install, you sign in with your Codehooks account instead of using an admin token, and it works in Claude Code, Claude Desktop, claude.ai and ChatGPT. It builds, deploys and tests code, and reads and writes data.
>
> A few things this server did have no remote tool: dropping collections, indexes, schemas, capped collections, import and export, writing to or deleting from the key-value store, and file storage. Use the [Codehooks CLI](https://codehooks.io/docs/cli) for those.
>
> To move over, remove this server from your client's MCP configuration and add the remote one as described on [that page](https://codehooks.io/docs/remote-mcp). Then, if nothing else uses it (a CI job, for example), remove the admin token you created for this server with `coho remove-admintoken`.
