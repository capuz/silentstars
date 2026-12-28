---
repo: "This-HW/hiway-kit"
name: "hiway-kit"
description: "A development kit where AI agents carry a task through to production-ready code on their own; people decide only at the planning and verification gates. Listed in Anthropic's Claude plugin directory. Claude Code · Codex · Antigravity."
readmeQualityOk: true
url: "https://github.com/This-HW/hiway-kit"
homepage: "https://hiway.thishw.com/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["agent-skills", "ai-agents", "antigravity", "claude-code", "claude-code-plugin", "claude-plugin", "claude-skills", "codex", "codex-plugin", "coding-agents"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-09-07T16:39:02Z"
lastCommitAt: "2026-12-28T14:35:09Z"
lastReleaseAt: "2026-12-28T08:30:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 58
maintainers: ["This-HW"]
openGraphImageUrl: "https://opengraph.githubassets.com/1af81152c30c5b1e7cbfab549b18f4bc233155694519245e181d6a5c1edaa7fb/This-HW/hiway-kit"
---

# hiway-kit

> **Done is an exit code, not a claim.**

hiway-kit is a plugin of agents, skills and rules for Claude Code, Codex, Antigravity and Hermes Agent. Larger work
goes through a plan before any code, and a task counts as finished only when the command that checks
it exits 0.

Ask a coding agent for a feature and it starts typing at once. An hour later it reports that
everything is done. Often a requirement nobody pinned down was guessed, the test it mentions never
ran, or a module boundary the design relied on quietly broke. The agent isn't lying. It has nothing
to check its work against except its own judgment. **hiway-kit gives it something else to check
against:** a plan whose completion conditions are written as commands, and a gate that reads exit
codes instead of sentences.

`/plan-task` records the completion commands for approval. `/auto-dev` implements the approved plan and
runs the spec check, code review, and security scan. It reports unresolved checks or guards to the
user. Completion requires fresh passing commands and passing review and security results. The
feedback ledger can supply lessons from review and security findings at a later path B session start.
