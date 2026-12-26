---
repo: "mzd-hseokkim/greenlight"
name: "greenlight"
description: "Automate your entire dev workflow — from Jira issue to merged PR — inside Claude Code. An automation plugin covering every step from a Jira issue to PR completion."
originalDescription: "Automate your entire dev workflow — from Jira issue to merged PR — inside Claude Code. Jira 이슈부터 PR 완료까지 전 단계 자동화 플러그인."
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/mzd-hseokkim/greenlight"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [57, 36]
topics: ["agile", "atlassian", "automation", "claude-code", "developer-workflow", "jira", "mcp"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 3
createdAt: "2026-02-15T01:50:07Z"
lastCommitAt: "2026-12-26T10:25:54Z"
lastReleaseAt: "2026-11-01T05:43:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 75
maintainers: ["mzd-hseokkim"]
openGraphImageUrl: "https://opengraph.githubassets.com/d92caebdd2fa046db2da63a4535a18a6d6ecc6f67b15973ee2e6cb7665382ad5/mzd-hseokkim/greenlight"
---

# Greenlight

**The agent carries an issue all the way through, and a person turns on the green light before it moves to the next step.**

Greenlight is a Claude Code plugin that handles a single issue from start to finish: level assessment → spec and plan → approval → tests first → implementation → verification → PR. It records every step on the issue. It supports Jira and Easy Redmine (experimental). The same plugin can also be installed in the Codex CLI and used step by step (v0.71.0). The workflow follows the company-wide [AI-native SDLC process](https://github.com/mzd-hseokkim/mzd-software-development-standard/tree/main/00-ai-native-sdlc-process) (v0.9.0b). The agent stops at points that require human approval. When you run several issues, people only review the final **to-do report** and make decisions.
