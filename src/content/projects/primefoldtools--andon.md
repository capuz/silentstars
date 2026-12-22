---
repo: "PrimeFoldTools/Andon"
name: "Andon"
description: "Stop hooks that stop AI coding agents (Claude Code, Codex) from claiming \"done\" without proof. A Lean quality system: every defect becomes a permanent countermeasure. Built by a manufacturing operator."
readmeQualityOk: true
url: "https://github.com/PrimeFoldTools/Andon"
homepage: "https://primefold.tools"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agentic-coding", "agents-md", "ai-agents", "ai-coding", "claude-code", "developer-tools", "lean", "llm", "poka-yoke", "prompt-engineering"]
stars: 173
forks: 12
openIssues: 0
closedIssues: 5
watchers: 3
contributors: 5
recentReleases: 1
createdAt: "2026-06-24T04:19:52Z"
lastCommitAt: "2026-12-22T20:24:56Z"
lastReleaseAt: "2026-11-10T15:32:53Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 33
maintainers: ["PrimeFoldTools", "CollinNerdahl", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1278748612/50a8edd1-bafd-4fce-a83e-0b3efe01c6e7"
---

# Andon

**Stop fixing the same AI mistake twice.**

A Lean *quality system* for AI-assisted work — operators turn recurring defects into countermeasures. Built by a manufacturing operator, for people who actually ship.

   [](https://hol.org/registry/plugins/primefoldtools%2Fandon)

> *Andon* is the cord on a Toyota line you pull to stop production when something's wrong. This is that cord for AI work: catch the defect, investigate it, and add a countermeasure.

*Not affiliated with [Andon Labs](https://andonlabs.com) (the AI-agent evaluation company). Same Lean word, different project — this is a solo, open-source operating kit.*

---

## The problem

If you work inside an AI agent every day, you know the failure modes:

- It **forgets** what you decided last week.
- It **repeats** mistakes you already corrected.
- It says **"done"** when it isn't.
- Projects **drift** — two sessions stomp the same file, context evaporates, you re-explain the same thing.

Most "AI tips" make the *output* a little better. Recurring defects also need explicit checks and follow-through.
