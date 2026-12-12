---
repo: "CedarLoom/cedarloom"
name: "cedarloom"
description: "CedarLoom: Claude Code plugins for planned, reviewed agent work"
readmeQualityOk: true
url: "https://github.com/CedarLoom/cedarloom"
homepage: "https://cedarloom.github.io/cedarloom/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [58, 35]
topics: ["agent-skills", "ai-agents", "claude-code", "claude-code-plugin"]
stars: 8
forks: 0
openIssues: 13
closedIssues: 632
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T07:50:23Z"
lastCommitAt: "2026-12-12T18:53:20Z"
lastReleaseAt: "2026-12-02T21:02:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 100
undervaluedScore: 63
maintainers: ["eikelandin", "cedarloom-release[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1458568505/7afa02cd-b098-48a9-9c7b-b664c5348201"
fundingLinks: ["GITHUB:https://github.com/eikelandin"]
---

# CedarLoom

CedarLoom makes Claude Code plan, test and review its own work before it hands a change to you. A risky task gets more checks than a small one. It is for developers who already use Claude Code on GitHub repositories.

It is one free plugin. You install it inside Claude Code; there is no separate app to run. How it works: [Concepts](https://cedarloom.github.io/cedarloom/concepts).

## Quick start

1. Check that you have the [requirements](#requirements). In a terminal, `claude --version` should print 2.1.345 or later, `node --version` 22.18.0 or later in the 22 line, or 24.3.0 or later, and `gh --version` any version.
2. Start Claude Code in any project (`claude`) and type these two lines at its prompt, one at a time:

   ```text
   /plugin marketplace add CedarLoom/cedarloom#stable
   /plugin install cedarloom@cedarloom
   ```
