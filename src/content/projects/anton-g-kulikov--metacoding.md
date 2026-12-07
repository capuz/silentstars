---
repo: "anton-g-kulikov/metacoding"
name: "metacoding"
description: "A workflow skill that enforces disciplined delivery for modern coding agents"
readmeQualityOk: true
url: "https://github.com/anton-g-kulikov/metacoding"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["copilot", "github-copilot", "vibe-coding", "vibecoding", "cursor", "cursor-ai", "cursor-ai-editor", "cursor-ai-project-rules", "claude-code", "codex"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-06-21T12:13:38Z"
lastCommitAt: "2026-12-07T10:32:50Z"
lastReleaseAt: "2026-12-01T12:54:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 70
maintainers: ["anton-g-kulikov"]
openGraphImageUrl: "https://opengraph.githubassets.com/58f78e32cf2bf3a799553a7188827293d2da455c1068b89a8d7c180d2f6d279a/anton-g-kulikov/metacoding"
---

# `metacoding`: Workflow Skills for Coding Agents

`metacoding` packages workflow skills for coding agents: shape a task with the user, build it test-first, review it, and close it one ticket at a time. It installs them for Codex, Claude Code, Antigravity, or Grok Build from one shared set of skills.

There are two ways to install the skills: as a plugin, which your agent installs from this repository, or with the `metacoding` CLI, which copies them into a project. Use one of the two in a project. With both, the agent lists each skill twice.

## Install as a Plugin

A plugin install needs no CLI. The agent takes the skills from this repository. A new plugin version comes with each release of this package.

In a plugin install each skill's name carries the plugin's name in front, such as `metacoding:metacoding-workflow`. In Claude Code you type `/metacoding:metacoding-workflow`. Grok Build adds the prefix only when two skills share a name, so there you type `/metacoding-workflow`.
