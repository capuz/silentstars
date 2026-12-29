---
repo: "linqiu919/bce-tool-rs"
name: "bce-tool-rs"
description: "bce-tool: MCP client for Better Context Engine — codebase indexing, semantic search and prompt enhancement (fork of ace-tool-rs)"
readmeQualityOk: true
url: "https://github.com/linqiu919/bce-tool-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 18
forks: 7
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-09-10T06:31:52Z"
lastCommitAt: "2026-12-29T08:04:41Z"
lastReleaseAt: "2026-12-29T04:44:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 27
maintainers: ["linqiu919"]
openGraphImageUrl: "https://opengraph.githubassets.com/f42b41cb5de3da25ffb07e14b35699e670919817e9fc0be9d3a01c899d5ee274/linqiu919/bce-tool-rs"
---

# bce-tool

**Fast, real-time MCP & CLI client for Better Context Engine.**

A Rust-powered codebase indexing, semantic search, and prompt enhancement client — native OS file watching, incremental checkpoint sync, and zero-scan hot retrievals for your AI coding assistant.

English · [简体中文](https://github.com/linqiu919/bce-tool-rs/blob/HEAD/README-zh-CN.md)

[Features](#features) · [How it works](#how-it-works) · [Quick start](#quick-start) · [MCP integration](#mcp-integration) · [Tools](#tools) · [CLI & config](#cli--configuration) · [Exclusions](#exclusions--limits) · [Architecture](#architecture)

---

`bce-tool` is the companion Rust MCP server and one-shot CLI client for [Better Context Engine](https://github.com/linqiu919/better-context-engine) (and compatible ACE endpoints). It watches active workspaces in the background, uploads only changed content chunks, advances checkpoints automatically, and serves fresh codebase context to AI coding assistants with minimal latency.
