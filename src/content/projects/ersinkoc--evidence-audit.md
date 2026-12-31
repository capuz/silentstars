---
repo: "ersinkoc/evidence-audit"
name: "evidence-audit"
description: "Proof-driven bug hunts and narrow fixes for any codebase. Portable Agent Skill for Claude Code, Codex, and compatible agents."
readmeQualityOk: true
url: "https://github.com/ersinkoc/evidence-audit"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-04T13:15:17Z"
lastCommitAt: "2026-12-31T11:25:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 16
maintainers: ["ersinkoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/62f2ca0ff850851c782dee5c0d7c7d630896c4883cfec00771c19a6142d23be6/ersinkoc/evidence-audit"
---

# Evidence Audit

> **Check out [WrongStack](https://wrongstack.com): AI coding, under your control.** A free, open-source AI coding agent for the terminal, browser, and desktop. It works with hosted or local models and [ships with an edition of this skill](#use-it-with-wrongstack).

An evidence-led bug hunting and fixing skill for concrete codebase scopes in any language. A defect counts only when a runnable proof reproduces it on current code against a cited contract (with a passing control case), and is called fixed only when a narrow patch makes a second proof pass three runs in a row. High-risk findings get a permanent regression test that was seen failing before the patch.

The package follows the [Agent Skills standard](https://agentskills.io/specification): one `skills/evidence-audit/` directory (`SKILL.md` plus bundled template and optional helper) that any skills-capable coding agent can load. Command execution is required to confirm anything; a chat-only environment can only list unconfirmed candidates.
