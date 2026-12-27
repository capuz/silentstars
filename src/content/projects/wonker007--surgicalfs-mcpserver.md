---
repo: "wonker007/surgicalfs-mcpserver"
name: "surgicalfs-mcpserver"
description: "High-performance, context-efficient filesystem MCP server built in Rust"
readmeQualityOk: true
url: "https://github.com/wonker007/surgicalfs-mcpserver"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-10T01:06:07Z"
lastCommitAt: "2026-12-27T18:27:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 17
maintainers: ["wonker007"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b5078129ca5b95aeadde1c48f0f7c4731499b98313b3a72c9d57b5cb3caf5f5/wonker007/surgicalfs-mcpserver"
---

# SurgicalFS MCP Server

A filesystem server for AI assistants that puts only what is needed into the
conversation. SurgicalFS speaks the [Model Context Protocol](https://modelcontextprotocol.io)
(MCP), so any MCP app — desktop assistants, code editors, command-line agents, web-based
AI apps — can use it to read, search, edit and inspect files on your computer.

**Version 0.7.5** · **50 tools** · single Rust binary · developed and tested on
Windows; also builds and passes its tests on Linux; not yet built on macOS · MIT
licence

---

## Why SurgicalFS

Every byte a tool returns becomes tokens in the AI model's context: it costs money, it
takes time, and it pushes earlier parts of the conversation out. A typical filesystem
server reads whole files, rewrites whole files to change one line, and returns
everything a search finds. SurgicalFS is built around one rule: **never put bytes into
the conversation that do not need to be there.**
