---
repo: "johannhartmann/cubase-mcp"
name: "cubase-mcp"
description: "MCP server that runs inside Cubase Pro 16 as an extension: read and write MIDI notes, edit tracks and time, render ranges to listen, undo – live in the open project."
readmeQualityOk: true
url: "https://github.com/johannhartmann/cubase-mcp"
language: "C++"
languages: ["C++"]
languagePcts: [68]
topics: ["cubase", "mcp", "model-context-protocol", "reverse-engineering", "vst3", "ai-music", "claude", "cpp", "daw", "llm"]
stars: 6
forks: 1
openIssues: 4
closedIssues: 87
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-12-13T17:10:50Z"
lastCommitAt: "2026-12-22T12:48:56Z"
lastReleaseAt: "2026-12-22T07:57:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 64
maintainers: ["johannhartmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcf4f3a030ef348e394630086fa115366d67df9d97b94580dc74235e873ac52c/johannhartmann/cubase-mcp"
---

# cubase-mcp

An [MCP](https://modelcontextprotocol.io) server that runs **inside Cubase 16** and lets an AI assistant edit
the open project live: read and write MIDI notes, create and rename tracks, mix, insert or cut out sections, render
a range to listen to it, and take back what got worse. It is built for an iterative loop:

> edit a section → render it and listen → change it → take back what got worse

Changes appear in Cubase's editors immediately. Check each result's `recovery` field before taking
another step. Some operations, such as saving over the active project file, cannot be undone.

## Cubase 15 and 16

On **Cubase 16**, enable **Cubase MCP** in the right zone under Project Plug-ins. No mixer insert is
required. Windows and macOS share the MCP tools, HTTP server and stdio bridge. Each platform has its own
adapter for Cubase's internal interfaces.

| Platform | Tested host | Installation |
|---|---|---|
| Windows 11 x64 | Cubase Pro 16.0.10.208 | [Per-user setup or ZIP](#windows-x64) |
| macOS 15 or later, Apple silicon | Cubase Pro 16.0.5.174 running natively | [Installer package or per-user script](#macos) |
