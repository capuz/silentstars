---
repo: "raoufb3n/magpie-moodboard"
name: "magpie-moodboard"
description: "Magpie Moodboard: a Claude Code plugin and skill that turns a one-line brief into a UI moodboard of real references from Mobbin, Refero, Lazyweb and Awwwards."
readmeQualityOk: true
url: "https://github.com/raoufb3n/magpie-moodboard"
homepage: "https://magpiemoodboard.tech/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["claude", "claude-code", "claude-code-plugin", "claude-code-skill", "design-inspiration", "design-references", "figma", "mcp", "moodboard", "ui-design"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-04T20:18:53Z"
lastCommitAt: "2026-12-08T13:42:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 29
maintainers: ["raoufb3n"]
openGraphImageUrl: "https://opengraph.githubassets.com/befd961713491dffc54863f310747f78adbf2b07e33effc4cd0be449bc5e875c/raoufb3n/magpie-moodboard"
---

Magpie Moodboard is a Claude Code plugin that turns a project brief into a curated moodboard of real UI references, with a "what to borrow"
note on every tile. It searches through **your own** Mobbin, Refero, Lazyweb and Awwwards connections, then writes a
design direction you can hand to code generation. No backend, no hosted content.

```
/magpie-moodboard:moodboard fintech wallet for freelancers, ios, trust-forward, Arabic RTL, 16 refs
```

You can also just ask for it in plain words ("make me a moodboard for a ride-hailing app"); the skill picks it up.

## Install

```
/plugin marketplace add raoufb3n/magpie-moodboard
/plugin install magpie-moodboard@magpie-plugins
```

> **Upgrading from 0.5.0 or earlier?** The plugin was renamed from `magpie` to `magpie-moodboard` in 0.6.0. Run
> `claude plugin uninstall magpie@magpie-plugins` and `claude plugin marketplace update magpie-plugins`, install it
> again with the command above, then sign in to Lazyweb (and Mobbin or Refero) once more.
