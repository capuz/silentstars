---
repo: "software-mansion/voyager"
name: "voyager"
description: "Erlang and Elixir runtime inspector - observe and debug running BEAM nodes, with MCP support"
readmeQualityOk: true
url: "https://github.com/software-mansion/voyager"
homepage: "https://voyager.swmansion.com/"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [88]
topics: ["beam", "debugging", "developer-tools", "elixir", "erlang", "introspection", "mcp", "monitoring", "observability", "otp"]
stars: 117
forks: 12
openIssues: 0
closedIssues: 68
watchers: 1
contributors: 12
recentReleases: 5
createdAt: "2026-04-19T08:55:50Z"
lastCommitAt: "2026-11-30T12:39:20Z"
lastReleaseAt: "2026-11-30T11:19:53Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["dependabot[bot]", "srzeszut", "hhubert6"]
openGraphImageUrl: "https://opengraph.githubassets.com/16d17e885ac541a6958283c92f65cbb413d6d08e5b76102cb8e723cbaaf21717/software-mansion/voyager"
discussionCount: 1
---

·
    ·
    ·

https://github.com/user-attachments/assets/8aa3f69e-a692-4b9d-9bf5-75d972f6370f

## Overview

Voyager is a desktop app that inspects running BEAM systems through one interface instead of a patchwork of shell commands copy-pasted into `iex`. It connects to any OTP 27+ node, local or remote, over plain Erlang distribution and surfaces the information the BEAM already exposes, in a form that is actually pleasant to read:

- **Node info** — memory and IO usage, schedulers, system limits, and running applications
- **Supervision trees** — a graphical, navigable view of each application's process hierarchy
- **Processes** — rank processes by memory, reductions, or message queue length, and drill into any one of them
- **ETS tables** — list tables, browse their contents, look up keys, and search with match specs
- **MCP server** — the same data for coding agents such as Claude Code or Cursor, so they can inspect a live system instead of guessing from source code
