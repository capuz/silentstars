---
repo: "hanelalo/browser-bridge"
name: "browser-bridge"
description: "Make your agent truly operate your browser window just like you do"
originalDescription: "让你的agent真的像你一样操控你的浏览器窗口"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hanelalo/browser-bridge"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
topics: ["dsh-plugin", "dsh", "mcp"]
stars: 60
forks: 10
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-08-02T00:34:09Z"
lastCommitAt: "2026-12-20T09:39:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 25
maintainers: ["hanelalo"]
openGraphImageUrl: "https://opengraph.githubassets.com/d25dede7be9bc53e555519e13c84d89f3566ff806e9967d6a282da8fa8e0fe8c/hanelalo/browser-bridge"
---

# Browser Bridge

A bridge that connects local tools to a real browser over WebSocket, without CDP.

The extension is installed in the browser and acts as the "hands". The server is a local WebSocket hub. The client is the entry point for sending commands (a Rust CLI), and it can also be exposed to agents such as Claude or Cursor through bridge-mcp.

## Project Structure

| Directory | Technology | Responsibility |
|------|------|------|
| `extension/` | Vue 3 + TypeScript (WXT / Manifest V3) | Installed in the browser, executes commands |
| `server/` | Rust (tokio + tokio-tungstenite) | WebSocket hub, routes commands and responses; optionally built-in MCP over HTTP |
| `client/` | Rust CLI (clap) | Sends commands, prints results |
| `bridge-core/` | Rust shared library | Transport layer (connect / auto-launch / reconnect), element locating, site recipes |
| `bridge-mcp/` | Rust (rmcp, MCP server) | Exposes all commands as MCP tools (stdio; `bridge-server` reuses the same tool set to provide the HTTP transport) |
