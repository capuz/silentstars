---
repo: "justfinethanku/ultra-doc"
name: "ultra-doc"
description: "Generate token-efficient, AI-readable documentation with JSON overlays that reduce context usage by 60-90%"
readmeQualityOk: true
url: "https://github.com/justfinethanku/ultra-doc"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-15T23:49:12Z"
lastCommitAt: "2026-12-27T07:43:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 39
maintainers: ["justfinethanku"]
openGraphImageUrl: "https://opengraph.githubassets.com/486fdc11728aa08665db1bc9b1b8d61285092ca9b7a30953608a7fc74ad7ed1b/justfinethanku/ultra-doc"
---

# Ultra-Doc 2.0

Ultra-Doc is a Claude Code plugin for maintaining two documentation folders:
`context_for_llms/` contains source Markdown and JSON indexes;
`context_for_humans/` contains generated human overviews. Node scripts handle
indexing, formatting, reference checks, and reporting. A Claude session can use
the skill to read code and write or correct prose.

The humanizer is a local, deterministic Markdown transformation. It does not
call an AI service, and its output needs review, especially code examples.
Passing validation checks paths and simple example patterns; it does not prove
that a document's behavioral claims match the source code.

## Install the Claude Code plugin

You need Claude Code with plugin support, Node.js, and Git on your `PATH`.
The local procedures were checked with Node.js 22.22.2 and Claude Code 2.1.318
on Linux arm64. The package declares Node.js >=14; older versions were not
verified in this audit. There are no npm dependencies or required API keys for
the deterministic scripts.

Run these commands in your terminal to add the marketplace and install the
plugin in your user configuration:
