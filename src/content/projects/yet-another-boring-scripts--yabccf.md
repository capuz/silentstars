---
repo: "yet-another-boring-scripts/YABCCF"
name: "YABCCF"
description: "Yet Another Boring CloudCLI Fork: an overlay for @cloudcli-ai/cloudcli 1.37.11 (Claude Code web UI)"
readmeQualityOk: true
url: "https://github.com/yet-another-boring-scripts/YABCCF"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["claude-code", "cloudcli", "codex", "opencode", "web-ui"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-28T22:18:43Z"
lastCommitAt: "2026-11-30T15:20:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["l2near"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7d1184c368229cdba7855cbf491bcf8937ec866ee01351b17adf2c4f572c653/yet-another-boring-scripts/YABCCF"
---

# YABCCF — Yet Another Boring CloudCLI Fork

English · [Русский](https://github.com/yet-another-boring-scripts/YABCCF/blob/HEAD/README.ru.md)

Part of *yet another boring scripts*. A personal fork of [CloudCLI UI](https://github.com/siteboon/claudecodeui) (`@cloudcli-ai/cloudcli` **1.37.11**),
the web UI for Claude Code, Codex, Cursor CLI and OpenCode. It is shipped as an overlay on top of the
npm package rather than as a rebuilt source tree.

## Cheaper Claude Code

The fork runs [yabtsp](https://github.com/yet-another-boring-scripts/yabtsp) (Yet Another Boring Token Shortening
Plugin) inside every Claude Code chat, and the sidebar entry **Agent plugins** shows what it saved and switches
between its *Save Money* and *Save Tokens* presets. It shortens what the model reads, not what you see in the chat.
Measured on real output (characters before → after):

| Output | Before | After |
|---|---:|---:|
| `git log -n 60` in a real repo | 138,369 | 5,939 |
| `ls -la` of a real `node_modules` | 36,992 | 6,533 |
| `curl` of a 476-item JSON response | 923,212 | 4,954 |
| `Read` of a 447-line source file (outline) | 11,969 | 2,406 |
