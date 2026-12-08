---
repo: "alonbaron/claude-skills"
name: "claude-skills"
description: "Six Claude Code skills + an unattended build loop, each measured with and without the plugin. 19/19 evals passing."
readmeQualityOk: true
url: "https://github.com/alonbaron/claude-skills"
homepage: "https://github.com/alonbaron/claude-skills/releases/latest"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [57, 40]
topics: ["agentic-development", "ai-agents", "claude-code", "claude-code-plugin", "claude-skills", "code-review", "developer-tools", "llm", "prompt-engineering", "yagni"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-06-25T12:13:07Z"
lastCommitAt: "2026-12-08T13:41:09Z"
lastReleaseAt: "2026-10-19T12:04:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 52
maintainers: ["alonbaron", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1280257962/685568a4-5c95-4978-a844-9b9a2d175453"
discussionCount: 0
---

---

## ◢ Install

```text
/plugin marketplace add alonbaron/claude-skills
/plugin install alon-skills@alonbaron
/plugin install workflow-watch@alonbaron
```

Works in the Claude Code CLI and the VS Code extension. Tested on macOS and Windows.

---

## ◢ Measured with and without the plugin

The [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals) suite has 19 behavioral cases, and each one runs with the plugin and without it. All 19 pass at the 0.7 threshold on Fable 5.2. The scores below are one selected case per skill, not an average:
