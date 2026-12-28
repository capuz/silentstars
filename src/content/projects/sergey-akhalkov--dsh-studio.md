---
repo: "sergey-akhalkov/dsh-studio"
name: "dsh-studio"
description: "A portable DeepSeek Harness setup: sixteen plugins that make an agent work in small verified steps (second-model review, loop recovery, lazy MCP, local memory), plus a one-command installer."
readmeQualityOk: true
url: "https://github.com/sergey-akhalkov/dsh-studio"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [70, 27]
topics: ["agent-skills", "agent-workflow", "ai-agents", "codex", "deepseek", "deepseek-harness", "dsh", "mcp", "nodejs", "openspec"]
stars: 5
forks: 0
openIssues: 5
closedIssues: 72
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-25T13:32:34Z"
lastCommitAt: "2026-12-28T16:12:46Z"
lastReleaseAt: "2026-12-06T09:58:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["sergey-akhalkov"]
openGraphImageUrl: "https://opengraph.githubassets.com/719c534e45de738fab3ef932331f6b68f3c8ad3c37cbd09e1f2b37b34647d5f5/sergey-akhalkov/dsh-studio"
discussionCount: 0
---

# dsh-studio

A portable setup for [DeepSeek Harness](https://www.deepseek.com/en/harness/) (DSH). Twenty-six plugin
bundles add rules, skills, second-model review, recovery guards, and memory to an agent
session; `@dsh-studio/setup` mounts all of them with working defaults, and one PowerShell command
reproduces the setup on another machine.

What changes in a session:

- The smallest complete change, with scope confirmed before it grows.
- A fix is proven by its original failure instead of asserted.
- Risky work comes back from a second model as a diff and a test report.
- A runaway loop or a stranded goal ends with a result or a named blocker.
- Context goes to the task: bulky shell output is routed.
- The repository is remembered between sessions, locally.

Every plugin is also installable on its own; use either the full setup or the individual plugins for
a given plugin, never both, because both mount the same row.

## Install or update

### Install individual plugins from Discover

The setup and every plugin are listed in the published market index:

```text
https://sergey-akhalkov.github.io/dsh-studio/index.json
```
