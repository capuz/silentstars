---
repo: "ChangeNode/notemesh"
name: "notemesh"
description: "Chat with your Obsidian (or git!) markdown on the go with your own private remote MCP Server"
readmeQualityOk: true
url: "https://github.com/ChangeNode/notemesh"
homepage: "https://changenode.com/notemesh"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["mcp-server", "obsidian", "mcp", "mcp-gateway", "markdown"]
stars: 15
forks: 3
openIssues: 1
closedIssues: 63
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-07-29T23:17:46Z"
lastCommitAt: "2026-12-18T22:23:00Z"
lastReleaseAt: "2026-10-29T22:08:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 44
maintainers: ["wiverson", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2d90534a1dcfbaaf48a3acd69c0bb734d7bc0d97413021c3ff2c98eb562ccb7/ChangeNode/notemesh"
fundingLinks: ["GITHUB:https://github.com/wiverson"]
discussionCount: 2
---

# NoteMesh

▶ **[Watch the introduction](https://www.youtube.com/watch?v=rnPVV98Lu2M)**, or
the [full NoteMesh playlist](https://www.youtube.com/playlist?list=PLUT1MufZhNJE)
(six videos: setup in under five minutes, connecting Claude and ChatGPT, and
one memory shared across all your agents).

**Talk to your Obsidian vault from an AI assistant.**

NoteMesh is a self-hosted MCP server for your Obsidian vault. It joins your vault
as another sync client — either through [Obsidian
Sync](https://obsidian.md/sync) using Obsidian's official [headless sync
client](https://github.com/obsidianmd/obsidian-headless), through **any git
remote**, or through **cloud storage you already use** (Dropbox, OneDrive, S3,
B2, WebDAV, SFTP, via rclone; in beta) — so the server keeps a live,
continuously-updating copy of your notes.
It then exposes that vault over
the [Model Context Protocol](https://modelcontextprotocol.io), so MCP clients
(Claude, Codex, ChatGPT, MCP Inspector, …) can search, read, and edit your notes.
Anything an assistant writes syncs back to your other devices the same way an
edit from your phone would.
