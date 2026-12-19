---
repo: "llm011/ethan-agent"
name: "ethan-agent"
description: "A lightweight, high-performance personal AI agent. Fast async core, pluggable tools, and open integration with external agent ecosystems (Claude Code, Codex, MCP). Simple to configure, easy to extend."
readmeQualityOk: true
url: "https://github.com/llm011/ethan-agent"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [54, 24]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-06-11T11:29:52Z"
lastCommitAt: "2026-12-19T09:31:23Z"
lastReleaseAt: "2026-07-20T04:07:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["github-actions[bot]", "jsongo", "ethanspiring"]
openGraphImageUrl: "https://opengraph.githubassets.com/51724847b646b848aff8d48ad621b24ffedc06102b40d9eff11ee09696a6da7e/llm011/ethan-agent"
---

# Ethan Agent

Saving a config field back to its default value now persists. Previously the change was dropped, so removing a config-based plugin (or reverting any setting) appeared to succeed while the old value stayed on disk. See [config save semantics](https://github.com/llm011/ethan-agent/blob/HEAD/docs/config-save.md).

Plugin management can remove preset skills (including companion-listen) using the existing skill-deletion state, preventing built-in skills from being restored on restart. Web/Desktop operation feedback uses toast notifications. See [plugin removal](https://github.com/llm011/ethan-agent/blob/HEAD/docs/plugin-removal.md).

A personal AI agent for persistent use on your own hardware: native or external execution kernels, tools and skills, local memory and knowledge, scheduled work, and Web/Desktop/mobile/chat interfaces.
