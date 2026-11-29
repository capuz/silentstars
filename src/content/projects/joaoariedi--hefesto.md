---
repo: "joaoariedi/hefesto"
name: "hefesto"
description: "A development harness for Claude Code: a spec-driven workflow, specialist agents, security guardrails, and quality gates enforced by hooks."
readmeQualityOk: true
url: "https://github.com/joaoariedi/hefesto"
language: "Shell"
languages: ["Shell"]
languagePcts: [86]
stars: 6
forks: 1
openIssues: 24
closedIssues: 36
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2025-09-02T01:58:57Z"
lastCommitAt: "2026-11-29T12:21:56Z"
lastReleaseAt: "2026-09-28T00:19:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 92
undervaluedScore: 83
maintainers: ["joaoariedi"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcd5b0ea33bd8fc620b61c9051152e78edcaa2dd25fdfb68d31a2114f5efae40/joaoariedi/hefesto"
---

---

## 🎯 What it is

Claude Code will happily write code from a one-line prompt. That works until the change is big
enough that "what were we building?" stops having an obvious answer — and then it fails quietly,
by building the wrong thing well.

Hefesto is a Claude Code plugin that adds the missing middle: a **workflow** (idea → spec → plan →
tasks → code → verification, with a human gate at each seam), **seven specialist agents** the workflow
dispatches, **sixteen hooks** that enforce the gates, **skills** the agents reason with, and a set
of **rules** that load into every session. It is one namespace of 27 `hef.*` commands; you pick the
path that fits the change, from a one-line fix to a full specification pipeline.

The parts that matter are the ones you cannot talk your way past:
