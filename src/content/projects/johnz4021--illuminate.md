---
repo: "johnz4021/illuminate"
name: "illuminate"
description: "Ask how your code works, get a checked, interactive map."
readmeQualityOk: true
url: "https://github.com/johnz4021/illuminate"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 36
forks: 5
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-03T01:51:01Z"
lastCommitAt: "2026-12-01T21:48:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 29
maintainers: ["johnz4021", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dcc92d507cffd0cca8ecd72a1eb71c54aab1538cdcec1d7b70a538469a1bb37/johnz4021/illuminate"
---

# <img src="https://raw.githubusercontent.com/johnz4021/illuminate/HEAD/docs/images/logo.svg" alt="" width="34" align="center"> illuminate

Ask Claude Code or Codex how your code works and get a map you can point at. Your agent reads the repo and draws the
answer as boxes and arrows in your browser. A plain program then checks every box and arrow against the real code before
you see it, so the map can't show something that isn't there.

[Install](#install) it in Claude Code or Codex.

Design: [Codemap v1 Design](https://claude.ai/artifact/55L8tokprGe61qtfpDXJ5h).

## Install

You need Claude Code (2.1.275 or later) or Codex, and Node 20.19 or later. There's no API key to set up: illuminate
uses your agent's own session and sign-in.

**Have your agent install it.** Paste this into Claude Code or Codex:

```
Install illuminate for me by following https://raw.githubusercontent.com/johnz4021/illuminate/main/INSTALL.md
```

**Or install it yourself**, in a terminal:

```
# Claude Code
claude plugin install illuminate --marketplace johnz4021/illuminate

# Codex
codex plugin marketplace add johnz4021/illuminate
codex plugin add illuminate@illuminate
```
