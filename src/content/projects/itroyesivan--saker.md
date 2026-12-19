---
repo: "ITroyeSivan/Saker"
name: "Saker"
description: "A security testing workbench for DeepSeek Harness Desktop: attack graph, asset graph, free-form roles, methods/modules, and knowledge base."
originalDescription: "DeepSeek Harness Desktop 的安全测试工作台：攻击图、资产图、自由角色、方法/模块和知识库。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ITroyeSivan/Saker"
homepage: "https://github.com/ITroyeSivan/Saker/releases/latest"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["code-audit", "deepseek-harness", "mcp", "red-team", "security-tools", "vulnerability-research", "ai-security", "evidence-management", "penetration-testing", "security-review"]
stars: 13
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-09-06T14:19:57Z"
lastCommitAt: "2026-12-19T09:29:56Z"
lastReleaseAt: "2026-10-07T07:43:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 56
maintainers: ["ITroyeSivan"]
openGraphImageUrl: "https://opengraph.githubassets.com/816f78d4e59630a549a5e57c5fe8f70c266f10853006e5edd65ef55abbaca901/ITroyeSivan/Saker"
---

# Saker

**A security testing workbench for DeepSeek Harness Desktop**

Saker is a plugin for DeepSeek Harness Desktop that handles web security testing. It keeps a test round's goals, methods, modules, roles, requests, findings, and asset relationships within the task. After a session ends, the context is compressed, or the work is handed to someone else, these records still open at the version they were created.

Sessions, models, permissions, workspaces, and MCP are managed by dsh. In a new session, select Saker, enter a target, and you can start. Selecting general conversation uses only dsh's native capabilities and does not load Saker methods.

## Why Saker

In late-stage security testing, the real difficulty is explaining things days later:

- Which method was used at the time, and which modules were selected?
- Which request, identity, and version does this finding correspond to?
- Which endpoints have been tested, which have not, and which are blocked by what conditions?
- Did a person review it, and was any judgment overturned?
