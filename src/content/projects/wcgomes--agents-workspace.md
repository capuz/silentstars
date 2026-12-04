---
repo: "wcgomes/agents-workspace"
name: "agents-workspace"
description: "Describe the outcome. Agents Workspace guides your AI assistant to coordinate specialists across research, design, marketing, data analysis, writing, software, and engineering, then bring their work together into a clear, reviewed result."
readmeQualityOk: true
url: "https://github.com/wcgomes/agents-workspace"
homepage: "https://github.com/wcgomes/agents-workspace"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["subagent-driven-development", "llm-wiki-knowledge-base", "loop-engineering", "self-learning-agents", "spec-driven-developement", "subagent-orchestration"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-04-20T04:17:43Z"
lastCommitAt: "2026-12-04T19:56:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 49
maintainers: ["wcgomes"]
openGraphImageUrl: "https://opengraph.githubassets.com/b33fed94b9ec2927b6284182d26f141dae1def72fb1cae513278452e3921d130/wcgomes/agents-workspace"
---

# Agents Workspace

**You ask. Your assistant does the work, delegates what earns it, and checks the result.**

[Quick Start](#quick-start) · [How it works](#how-it-works) · [Use cases](#one-workflow-different-domains) · [Installation](#installation-reference)

Describe the outcome. Agents Workspace guides your AI assistant through research, design, writing, data analysis, software, and engineering work: it does most of the work itself with a focused context, hands noisy research and large self-contained parts to subagents, and has a fresh reviewer check the result.

It distributes reusable skills and instructions, not a separate runtime. Your AI tool supplies the models, tools, and subagent execution; the policy [routes each subagent's model and effort](#model-routing) by task type.

## Quick Start

You need a [target tool](#installer-targets), Bash, `curl`, and `unzip`.
