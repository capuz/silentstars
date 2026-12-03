---
repo: "altrace-dev-role/rashomon"
name: "rashomon"
description: "Verify what your Claude Code agent actually did. Rashomon keeps an independent record of every tool call, subagent, failed command, and flags when the agent's summary says all tests pass but something failed. Open-source AI agent verification, hallucination detection, and audit tool. Local-only, no telemetry."
readmeQualityOk: true
url: "https://github.com/altrace-dev-role/rashomon"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["audit", "audit-logging", "audit-trail", "claude", "claude-ai", "claude-code", "claude-plugin", "coding-agent", "debugging", "developer"]
stars: 159
forks: 7
openIssues: 7
closedIssues: 6
watchers: 3
contributors: 7
recentReleases: 5
createdAt: "2026-09-18T22:58:51Z"
lastCommitAt: "2026-12-01T20:10:24Z"
lastReleaseAt: "2026-11-21T19:11:34Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 87
undervaluedScore: 29
maintainers: ["k4rthiknerella", "claude", "lutic1"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1f4166dd2cebdea919c6b2213add72988648c29b29b24ccd07efeb5c7411e52/altrace-dev-role/rashomon"
discussionCount: 0
---

# rashomon

**AutoSteer for Claude Code: brief the agent before it writes, check the result
after.**

AutoSteer hands your Claude Code agent what your repository already knows about
the files a request touches, and tells you at the end of a turn whether a test
or build passed after the last edit.

It never blocks the agent. The record is a folder on your machine; rashomon
sends it nowhere and makes no network connection. The notes it gives the agent
become part of the conversation, like anything else the agent reads.

## AutoSteer

AutoSteer is rashomon's steering layer, and the direction the project is
heading. Coding agents read and write code well, but in a large codebase they
miss things: a caller in another package, a helper they should have reused, a
convention the team settled last year.

AutoSteer's goal is to know those things and hand the agent the ones that
matter for the task in front of it:
