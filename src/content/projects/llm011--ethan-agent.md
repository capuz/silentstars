---
repo: "llm011/ethan-agent"
name: "ethan-agent"
description: "A lightweight, high-performance personal AI agent. Fast async core, pluggable tools, and open integration with external agent ecosystems (Claude Code, Codex, MCP). Simple to configure, easy to extend."
readmeQualityOk: true
url: "https://github.com/llm011/ethan-agent"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [56, 24]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-06-11T11:29:52Z"
lastCommitAt: "2026-12-25T03:54:52Z"
lastReleaseAt: "2026-07-20T04:07:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 45
maintainers: ["jsongo", "github-actions[bot]", "ethanspiring"]
openGraphImageUrl: "https://opengraph.githubassets.com/51724847b646b848aff8d48ad621b24ffedc06102b40d9eff11ee09696a6da7e/llm011/ethan-agent"
---

# Ethan Agent

People KB gains a source-agnostic work-event write entry (`people_event_write`): it defaults to a small read-only preview, gates writes behind the explicit `team.yaml` roster or same-turn named consent, files events by event-time quarter, merges multi-source duplicates while keeping corrections separate, and is idempotent via stable event keys / content fingerprints. It does not depend on Feishu tasks or any monitor. See [people event rules](https://github.com/llm011/ethan-agent/blob/HEAD/docs/knowledge.md#人物工作事件通用写入people_event_write).

Saving a config field back to its default value now persists. Previously the change was dropped, so removing a config-based plugin (or reverting any setting) appeared to succeed while the old value stayed on disk. See [config save semantics](https://github.com/llm011/ethan-agent/blob/HEAD/docs/config-save.md).

Plugin management can remove preset skills (including companion-listen) using the existing skill-deletion state, preventing built-in skills from being restored on restart. Web/Desktop operation feedback uses toast notifications. See [plugin removal](https://github.com/llm011/ethan-agent/blob/HEAD/docs/plugin-removal.md).
