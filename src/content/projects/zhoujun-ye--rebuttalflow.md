---
repo: "Zhoujun-Ye/RebuttalFlow"
name: "RebuttalFlow"
description: "An external, file-first research workflow orchestration framework for Claude Code & Codex — protocol locks, audited evidence, Critic loops, and hash-bound OpenReview publishing."
readmeQualityOk: true
url: "https://github.com/Zhoujun-Ye/RebuttalFlow"
homepage: "https://zhoujun-ye.github.io/RebuttalFlow/"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-29T07:17:54Z"
lastCommitAt: "2026-11-30T12:35:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 37
maintainers: ["Zhoujun-Ye"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee06095004ca2cd1b6e4eb97755aa1eae6fba4220f6a36bf2e6d98ccc3c3afb7/Zhoujun-Ye/RebuttalFlow"
---

# RebuttalFlow

**An External Research Workflow Orchestration Framework for Coding Agents**

*Not another coding agent. Not a prompt pack. A deterministic, file-first harness that orchestrates Claude Code & Codex from reviewer quote to locked experiment, audited evidence, and hash-bound submission.*

  &nbsp;&nbsp;|&nbsp;&nbsp;

  watch an 8-node rebuttal run pause at <code>HITL gate 01</code>, see the Critic send a cherry-picked draft back for revision, and try tampering with 1 character at <code>HITL gate 02</code> to trigger a hash-mismatch block.

---

## Why RebuttalFlow?

Coding agents like **Claude Code** and **Codex** are great at writing scripts and drafting prose—but academic rebuttals fail in ways that prompts alone cannot prevent: silent protocol edits, cherry-picked runs, unverified citations, broken state after a crash, or accidental writes to OpenReview.

**RebuttalFlow wraps your existing coding agents in a deterministic Python control plane.**
