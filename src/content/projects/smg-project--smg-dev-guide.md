---
repo: "smg-project/smg-dev-guide"
name: "smg-dev-guide"
description: "Shepherd Model Gateway Claude Code Skills"
readmeQualityOk: true
url: "https://github.com/smg-project/smg-dev-guide"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [63, 37]
stars: 14
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-03-02T17:13:44Z"
lastCommitAt: "2026-12-20T08:36:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 67
undervaluedScore: 38
maintainers: ["hello-alexmcc", "slin1237", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/60f121fe5e3a8581644479a397eed45e99acfdc65dd18ddbaf389a247bef9a06/smg-project/smg-dev-guide"
---

# SMG Dev Guide

The agent-native development guide for the [Shepherd Model Gateway](https://github.com/smg-project/smg): eight skills that change what a coding agent **does** in the SMG repository, grounded in SMG's own code and history, and kept **verifiably in sync** with it by scripts.

Works with **Claude Code** (as a plugin, with hooks and subagents), and with **Codex**, **Gemini CLI**, **Google Antigravity** and **Cursor** through the Agent Skills format. SMG's own CI installs this plugin into every automated PR review ([`claude-code-review.yml`](https://github.com/smg-project/smg/blob/main/.github/workflows/claude-code-review.yml)), and SMG's `REVIEW.md` asks reviewers to run `smg:review-pr`.
