---
repo: "sergey-akhalkov/dsh-studio"
name: "dsh-studio"
description: "A portable DeepSeek Harness setup: sixteen plugins that make an agent work in small verified steps (second-model review, loop recovery, lazy MCP, local memory), plus a one-command installer."
readmeQualityOk: true
url: "https://github.com/sergey-akhalkov/dsh-studio"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [70, 28]
topics: ["agent-skills", "agent-workflow", "ai-agents", "codex", "deepseek", "deepseek-harness", "dsh", "mcp", "nodejs", "openspec"]
stars: 5
forks: 0
openIssues: 4
closedIssues: 72
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-25T13:32:34Z"
lastCommitAt: "2026-12-27T12:44:15Z"
lastReleaseAt: "2026-12-06T09:58:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 63
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/11d16bfea12e108ea2e5749100b18c958f825625971d78d3b214826bb4648dc7/sergey-akhalkov/dsh-studio"
---

# dsh-studio

A portable setup for [DeepSeek Harness](https://www.deepseek.com/en/harness/) (DSH). Twenty-five plugin
bundles add rules, skills, MCP access, second-model review, recovery guards, and memory to an agent
session; `@dsh-studio/setup` mounts all of them with working defaults, and one PowerShell command
reproduces the setup on another machine.

What changes in a session:

- The smallest complete change, with scope confirmed before it grows.
- A fix is proven by its original failure instead of asserted.
- Risky work comes back from a second model as a diff and a test report.
- A runaway loop or a stranded goal ends with a result or a named blocker.
- Context goes to the task: MCP tool schemas load on first use, bulky shell output is routed.
- The repository is remembered between sessions, locally.

Every plugin is also installable on its own; use either the full setup or the individual plugins for
a given plugin, never both, because both mount the same row.

## Install or update

### Install individual plugins from Discover

The setup and every plugin are listed in the published market index:

```text
https://sergey-akhalkov.github.io/dsh-studio/index.json
```
