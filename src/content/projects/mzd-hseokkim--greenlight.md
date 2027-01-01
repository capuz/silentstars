---
repo: "mzd-hseokkim/greenlight"
name: "greenlight"
description: "Automate your entire dev workflow — from Jira issue to merged PR — inside Claude Code. An automation plugin covering every stage from Jira issue to completed PR."
originalDescription: "Automate your entire dev workflow — from Jira issue to merged PR — inside Claude Code. Jira 이슈부터 PR 완료까지 전 단계 자동화 플러그인."
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/mzd-hseokkim/greenlight"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [51, 43]
topics: ["agile", "atlassian", "automation", "claude-code", "developer-workflow", "jira", "mcp"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 3
createdAt: "2026-02-15T01:50:07Z"
lastCommitAt: "2026-12-31T16:10:33Z"
lastReleaseAt: "2026-11-01T05:43:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 76
maintainers: ["mzd-hseokkim"]
openGraphImageUrl: "https://opengraph.githubassets.com/d92caebdd2fa046db2da63a4535a18a6d6ecc6f67b15973ee2e6cb7665382ad5/mzd-hseokkim/greenlight"
postedAt: "2026-12-29T11:41:11.648Z"
---

# Greenlight

**The agent carries an issue all the way through, and a human turns on the green light before it moves to the next step.**

This plugin takes a single issue through **level classification → spec and plan → approval → tests first → implementation → verification → PR** using Claude Code, and records every step on the issue. Jira and Easy Redmine (experimental) are supported. The same plugin can be installed in Codex CLI and used step by step (v0.71.0). The workflow follows the company-wide [AI-native SDLC process](https://github.com/mzd-hseokkim/mzd-software-development-standard/tree/main/00-ai-native-sdlc-process) (v0.9.0b). The agent stops at points that require human approval. When you run several issues, the human only reviews the **to-do report** at the end and makes the decisions.
