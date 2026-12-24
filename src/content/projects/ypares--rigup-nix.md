---
repo: "YPares/rigup.nix"
name: "rigup.nix"
description: "AI agents and Nix: parametrable skills/instructions and tools, packaged together in a reproducible and modular fashion"
readmeQualityOk: true
url: "https://github.com/YPares/rigup.nix"
language: "Nix"
languages: ["Nix", "Rust"]
languagePcts: [62, 34]
topics: ["ai-agents", "nix", "skills", "riglets", "nix-flake", "nix-modules", "claude-skills", "harness", "agent-rig-system", "llm-agents"]
stars: 100
forks: 6
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-12-13T02:46:32Z"
lastCommitAt: "2026-12-24T10:50:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 46
maintainers: ["ffatghub", "YPares"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd237a2e21cb6067563cfdbc788ef68f53d9b6fc99412d6113454951148e9362/YPares/rigup.nix"
discussionCount: 0
---

# Self-Contained & Modular AI Agent Config

`rigup` is a Nix-based system for packaging knowledge, instructions and skills for your AI agent with the tools and configuration needed to execute them.

A _riglet_ is _executable knowledge_:

- metadata to indicate to your agent what this riglet is for and when it is useful to consult it
- a set of operations, instructions, processes, a.k.a a new [Skill](https://code.claude.com/docs/en/skills) for your agent
- the tools (nix packages) needed to execute these instructions
- the configuration for these tools (if any)

By combining the relevant riglets together, you build your agent's _rig_: the tools it needs to work on your project, and the operational knowledge it needs to use those tools properly and efficiently.
