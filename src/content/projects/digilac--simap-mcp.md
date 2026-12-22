---
repo: "Digilac/simap-mcp"
name: "simap-mcp"
description: "An MCP (Model Context Protocol) server for interacting with simap.ch, Switzerland's public procurement platform."
readmeQualityOk: true
url: "https://github.com/Digilac/simap-mcp"
homepage: "https://www.npmjs.com/package/@digilac/simap-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["claude", "mcp", "model-context-protocol", "nodejs", "procurement", "simap", "switzerland", "tenders", "typescript"]
stars: 11
forks: 4
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-02-25T09:22:33Z"
lastCommitAt: "2026-12-22T12:48:29Z"
lastReleaseAt: "2026-04-17T12:36:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 69
maintainers: ["mathieumaf", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/51d299943eb1f236330d9a18e6282b708c8dfb6519fbc2539df3150bf0be3059/Digilac/simap-mcp"
---

# simap MCP Server

Search and read Swiss public tenders from [simap.ch](https://www.simap.ch/) in Claude and other AI assistants, through the [Model Context Protocol](https://modelcontextprotocol.io/) (MCP).

It uses simap's public API: no account, no API key, read-only. This is an unofficial project by [Digilac](https://www.digilac.ch/), not affiliated with simap.ch.

## What you can ask

- _"Show me the tenders published today in simap"_
- _"Find construction tenders in canton Vaud in simap"_
- _"Give me the details of the second one"_
- _"Which CPV codes cover IT services in simap?"_
- _"Should we bid on this tender?"_ (with its simap.ch link)

Mentioning "simap" helps the assistant pick the right tools.

## Installation

You need [Node.js](https://nodejs.org/) 22.22 or later (pick the LTS version) and an MCP client.

### Claude Desktop

1. Open **Settings → Developer → Edit Config**. This opens the folder that holds `claude_desktop_config.json`.
2. Open that file in a text editor and paste the block below. If it already has an `mcpServers` section, add only the `"simap"` entry to it.
