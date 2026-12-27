---
repo: "Senguk520/dsh-multitask"
name: "dsh-multitask"
description: "A Multitask \"shock absorber\" plugin & agent preset for DeepSeek Harness (DSH): the main chat only plans, briefs subagents and summarizes results, while file reads, commands, search and builds all run inside subagent contexts. Four worker types, an approval gate, zero DSH source changes."
readmeQualityOk: true
url: "https://github.com/Senguk520/dsh-multitask"
homepage: "https://www.npmjs.com/package/dsh-multitask"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-preset", "context-engineering", "context-management", "cordis", "deepseek-harness", "dsh", "dsh-plugin", "dsh-plugins", "multitask", "subagents"]
stars: 57
forks: 3
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-07T11:07:11Z"
lastCommitAt: "2026-12-27T15:27:08Z"
lastReleaseAt: "2026-11-08T06:50:39Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 43
maintainers: ["Senguk520", "github-actions[bot]", "fantasy-flowers"]
openGraphImageUrl: "https://opengraph.githubassets.com/713a4d4c68a799c48d01f1c5c772cafbfe6fb4ad22087da62b7bb9e89231d7ba/Senguk520/dsh-multitask"
---

A work mode for **DeepSeek Harness（DSH）** in which **the main conversation does exactly three things**: understand what you asked for, turn it into task briefs, and report back what the Subagents concluded. Every piece of process data — file contents, command output, build logs, search results, dead ends — is digested inside a **Subagent's context** and never enters the main one. The main conversation therefore holds only high-value information.

This is a **mechanism**, not a prompt asking the model to behave. Once the mode is selected, the main conversation (the coordinator) genuinely has a narrower tool surface: the tools that would drag in process data — writing files, running commands, searching the web — are **not in its visible set**. It cannot call them, so it cannot pollute its own context. A Subagent (worker) is the opposite: it gets the full tool surface, does the work, and returns only its conclusion.

Zero runtime dependencies. No changes to DSH source.

At a glance:
