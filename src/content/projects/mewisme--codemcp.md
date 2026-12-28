---
repo: "mewisme/codemcp"
name: "codemcp"
description: "VS Code extension that exposes your open workspace to MCP clients (ChatGPT, Claude) with in-editor approvals. Rust gateway, Cloudflare and OpenAI tunnels, OAuth."
readmeQualityOk: true
url: "https://github.com/mewisme/codemcp"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [77, 20]
topics: ["chatgpt", "openai", "mcp-server", "claude", "cloudflare-tunnel", "model-context-protocol", "rust", "vscode", "vscode-extension"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-27T11:34:01Z"
lastCommitAt: "2026-12-28T13:29:42Z"
lastReleaseAt: "2026-08-31T12:03:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 41
maintainers: ["mewisme"]
openGraphImageUrl: "https://opengraph.githubassets.com/52058eadb70626c5ee213739a0ece9ae165618f529ebf3d8f5d7bea55a7b2af6/mewisme/codemcp"
discussionCount: 0
---

Connect ChatGPT, Claude or any other AI client to the project you have open in VS Code. It can read and search your code, make
edits, run commands and tests, use Git and debug, all through your editor, and every change waits for your approval first.

Works with **Microsoft Visual Studio Code** (Stable and Insiders), on your machine, WSL, SSH or a Dev Container.

> **Important**
>
> Approvals and Workspace Trust are policy, not an OS sandbox: an approved command runs with your full privileges. Read
> the [security model](https://github.com/mewisme/codemcp/blob/HEAD/docs/concepts/security.md) before exposing the workspace to any network.
