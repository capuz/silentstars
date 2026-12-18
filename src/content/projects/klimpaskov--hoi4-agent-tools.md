---
repo: "klimPaskov/hoi4-agent-tools"
name: "hoi4-agent-tools"
description: "HOI4 modding tools for agents: local references, visual previews, focus trees, interfaces and maps."
readmeQualityOk: true
url: "https://github.com/klimPaskov/hoi4-agent-tools"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [76, 24]
topics: ["coding-agents", "hearts-of-iron-iv", "hoi4", "mcp", "modding", "model-context-protocol"]
stars: 12
forks: 3
openIssues: 61
closedIssues: 46
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-07-10T22:50:02Z"
lastCommitAt: "2026-12-18T09:54:48Z"
lastReleaseAt: "2026-10-19T14:26:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 51
maintainers: ["klimPaskov"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2c8171a6b2491df19dcc4579c5c54d4b2732a383acba4a32766a58687395dce/klimPaskov/hoi4-agent-tools"
---

An <a href="https://modelcontextprotocol.io/">MCP</a> server that helps coding agents build and edit <em>Hearts of Iron IV</em> mods.

Make focus trees, events and decisions. Edit maps and generate a new world. Preview windows, trees and maps, find the right rule in the docs, fix broken script and balance AI choices.

## What it does

Your agent can build and edit focus trees, events, decisions and maps, and generate a new world from a reference image ([map guide](https://github.com/klimPaskov/hoi4-agent-tools/blob/HEAD/docs/map.md)).
It previews focus trees, technology folders, windows and maps, finds the right rule in the game's documentation, fixes broken script and tunes AI choices.
You describe what you want; the agent picks the right tools.

## Quick start

Agent Tools is an MCP server: a program your AI coding agent starts and calls for its HOI4 tools. The agent app that does this is the MCP client. Any client that supports MCP servers works, for example Claude Code, Claude Desktop, Cursor or Codex.
