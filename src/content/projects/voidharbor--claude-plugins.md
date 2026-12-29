---
repo: "voidharbor/claude-plugins"
name: "claude-plugins"
description: "Claude Code plugin marketplace: c-assistant session triage with SeaShell Lookout cards, plus the voidharbor skill bundle."
readmeQualityOk: true
url: "https://github.com/voidharbor/claude-plugins"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-31T07:52:26Z"
lastCommitAt: "2026-12-29T22:49:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 72
undervaluedScore: 11
maintainers: ["voidharbor"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff8e765b1b023ac1725a6625498c298ca0b40ed6a9091294da23d781dd4e69ba/voidharbor/claude-plugins"
fundingLinks: ["KO_FI:https://ko-fi.com/voidharbor"]
---

# claude-plugins

Sixteen small skills for [Claude Code](https://claude.com/claude-code). Most are a
single markdown file with no dependencies; `refresh` and `ultra-prompt` share one
Python script, `chrome-tabs-all`, `rename-session`, `memory-curate` and `sparring` ship
one each, and `c-assistant` two.
Nothing to build either way.

## Install

Everything at once:

```
/plugin marketplace add voidharbor/claude-plugins
/plugin install voidharbor@voidharbor
```

That gives you all sixteen, namespaced as `/voidharbor:<name>` (e.g. `/voidharbor:refresh`).

Or pick a la carte. Each skill is also its own plugin, independent of the rest:

```
/plugin marketplace add voidharbor/claude-plugins
/plugin install efmtu@voidharbor
```
