---
repo: "erikdarlingdata/claude-plugins"
name: "claude-plugins"
description: "Claude Code plugins from Erik Darling Data"
readmeQualityOk: true
url: "https://github.com/erikdarlingdata/claude-plugins"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [49, 48]
stars: 33
forks: 6
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-10T02:00:04Z"
lastCommitAt: "2026-12-29T17:39:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 42
maintainers: ["erikdarlingdata"]
openGraphImageUrl: "https://opengraph.githubassets.com/dadf890612b1c34c139482d539db4e794e9c2ab619cd6d0d827df3c5d0cac16b/erikdarlingdata/claude-plugins"
fundingLinks: ["GITHUB:https://github.com/erikdarlingdata", "PATREON:https://patreon.com/DarlingData", "CUSTOM:https://go.erikdarling.com/Donate"]
---

# Darling Data — Claude Code plugins

A [Claude Code plugin marketplace](https://code.claude.com/docs/en/plugin-marketplaces)
from [Darling Data](https://erikdarling.com).

Read these docs as a website: <https://erikdarlingdata.github.io/claude-plugins/>

```
/plugin marketplace add erikdarlingdata/claude-plugins
```

## Plugins

### `sqlserver-query-plans`

Teaches Claude to read a SQL Server execution plan and say what is actually slow,
and why.

```
/plugin install sqlserver-query-plans@erikdarling
```

Point Claude at a `.sqlplan` file and ask. The skill is model-invoked — you do not
need to call it explicitly.

The hard part of plan analysis is not spotting operators. It is knowing which
numbers mean what they appear to mean. This plugin is built mostly out of the
conclusions that sound authoritative and are wrong:
