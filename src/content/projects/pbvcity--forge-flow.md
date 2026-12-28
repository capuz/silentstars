---
repo: "pbvcity/Forge-Flow"
name: "Forge-Flow"
description: "An engineering workflow for coding agents, on Claude Code, Codex, and Pi."
readmeQualityOk: true
url: "https://github.com/pbvcity/Forge-Flow"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [80, 20]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-06T12:25:21Z"
lastCommitAt: "2026-12-28T07:58:06Z"
lastReleaseAt: "2026-11-15T20:08:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 38
maintainers: ["pbvcity"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c07dfa371323d5df9372206fdc97f25e11d294bf6778b02513cc1e157735b72/pbvcity/Forge-Flow"
---

# Forge Flow

An engineering workflow for coding agents. Models make the judgments and tools keep the facts true. A one-line fix takes no ceremony, and a plan can run overnight with nobody watching.

[中文说明](https://github.com/pbvcity/Forge-Flow/blob/HEAD/README.zh-CN.md)

Forge Flow runs on Antigravity, Claude Code, Codex, and Pi, with whichever models you have. It needs no account or server. MIT licensed.

## Install

**Antigravity**

```
agy plugin install https://github.com/pbvcity/Forge-Flow
```

**Claude Code**

```
claude plugin marketplace add pbvcity/Forge-Flow
claude plugin install ff@forge-flow
```

**Codex**

```
codex plugin marketplace add pbvcity/Forge-Flow
codex plugin add ff@forge-flow
```

**Pi**

```
pi install git:github.com/pbvcity/Forge-Flow
```

The command-line tool needs Node 22 or newer. Then run setup once. It finds your tools and models, writes `~/.ff/config.json`, and offers model tiers for sub-agents, so routine work goes to a cheaper model and reviews to a stronger one. It keeps tiers you already have.

| Claude Code | Codex | Antigravity | Pi |
|---|---|---|---|
| `/ff:setup` | `$ff:setup` | `/ff-setup` | `/ff-setup` |
