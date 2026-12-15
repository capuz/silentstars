---
repo: "jack1590/RokuMCP"
name: "RokuMCP"
description: "Roku MCP Server -- A Model Context Protocol (MCP) server that enables LLM-driven automation of Roku devices. Exposes tools for app deployment, ECP remote control (keypress, launch, device queries), screenshot capture, SceneGraph node inspection, and BrightScript debug console access over stdio."
readmeQualityOk: true
url: "https://github.com/jack1590/RokuMCP"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
stars: 6
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-03-25T15:58:05Z"
lastCommitAt: "2026-12-15T16:57:11Z"
lastReleaseAt: "2026-11-27T13:36:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 67
maintainers: ["jack1590", "jeanbenitezu", "ignaciorevuelta"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c65f511c0990b7f10b91fc32c3213942dccae41b6bd3ad7f0194bf3f5531ce4/jack1590/RokuMCP"
---

# roku-mcp

A [Model Context Protocol](https://modelcontextprotocol.io/) (MCP) server for Roku device automation. Exposes tools for app deployment, ECP remote control, screenshot capture, SceneGraph node inspection, BrightScript debug console access, Audio Guide speech capture (macOS), certification preflight, deep-link and registry tools, ECP performance queries, profiling, and stream diagnosis. It drives Roku devices on your local network and, since 1.9.0, [Roku Cloud Emulator (RCE)](#roku-cloud-emulator-rce) Cloud Devices.

## Install

The server ships as a single `npx` command. Install once globally if you prefer, or let your MCP client launch it on demand via `npx -y roku-mcp` — both work.

```bash
npm install -g roku-mcp     # optional, global install
# or just point your client at: npx -y roku-mcp
```

### Plugin mode (Claude Code and Cursor)

> Unofficial community tool. Not affiliated with or endorsed by Roku, Inc.

The repo also ships as a plugin: the MCP server, workflow skills, and Cursor rules, registered together.
