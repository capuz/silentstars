---
repo: "Neftedollar/FsLangMCP"
name: "FsLangMCP"
description: "Give your AI coding agent the F# compiler. A local MCP server for cross-project search, type checks and rename previews in Claude Code, Codex, Cursor and GitHub Copilot."
readmeQualityOk: true
url: "https://github.com/Neftedollar/FsLangMCP"
homepage: "https://neftedollar.com/FsLangMCP/"
language: "F#"
languages: ["F#"]
languagePcts: [93]
topics: ["agentic-ai", "ai-agents", "claude", "code-intelligence", "copilot", "cursor", "developer-tools", "dotnet", "fsharp", "language-server"]
stars: 39
forks: 2
openIssues: 20
closedIssues: 163
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-05T23:35:04Z"
lastCommitAt: "2026-12-15T15:51:48Z"
lastReleaseAt: "2026-05-19T07:52:37Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 47
maintainers: ["Neftedollar", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/81629986b72b00c95314c772d43226907534b0dc992366b222103c83754abec4/Neftedollar/FsLangMCP"
discussionCount: 0
---

# FsLangMCP — semantic F# for your AI coding agent

**Stop your agent grepping F#.** Give it the real compiler: cross-project `find`, a trustworthy `check` verdict, types, rename, dead-code — over MCP.

[Documentation](https://neftedollar.com/FsLangMCP/) · [Getting started](https://neftedollar.com/FsLangMCP/guide/getting-started/) · [Tools reference](https://neftedollar.com/FsLangMCP/tools/reference/)

       alt="An AI agent answering 'where is Order used, and does it compile?' against examples/quickstart: set_project, then check returns clean, then find resolves 17 cross-project Order sites including 9 in App that grep-on-Domain missed. Real MCP calls, no grep." />

## Why

Text search misses the semantics F# depends on — partial application, aliased `open`s, shadowed bindings, cross-project uses, record-field set-sites, CE custom-operations — and over-matches comments and strings. FsLangMCP resolves symbols via the real compiler (FCS in-process + FSAC LSP), so your agent gets trustworthy answers instead of grep noise.
