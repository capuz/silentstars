---
repo: "webpatser/stalwart-mcp"
name: "stalwart-mcp"
description: "Rust MCP server for Stalwart Mail Server — AI mail access via JMAP, sovereign and self-hosted"
readmeQualityOk: true
url: "https://github.com/webpatser/stalwart-mcp"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 9
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-04-14T09:59:11Z"
lastCommitAt: "2026-12-18T09:58:32Z"
lastReleaseAt: "2026-12-15T17:57:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 73
maintainers: ["webpatser", "danielmrdev", "danielk-am"]
openGraphImageUrl: "https://opengraph.githubassets.com/73a7945fa9ff308ab9b8e2ae9d39735574c6a395448e42d7cf16c2f96352792e/webpatser/stalwart-mcp"
---

# stalwart-mcp

A Rust-based [MCP](https://modelcontextprotocol.io/) server for [Stalwart Mail Server](https://stalw.art/). It lets AI assistants access mail via JMAP while keeping your data under your own jurisdiction.

## Why

Existing Gmail and Outlook MCP servers route queries through Google/Microsoft APIs. With stalwart-mcp, AI queries hit **your** Stalwart instance directly. Mail data never leaves your infrastructure; only the AI questions and answers go to the LLM provider.
