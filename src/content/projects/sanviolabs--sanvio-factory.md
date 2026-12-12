---
repo: "SanvioLabs/sanvio-factory"
name: "sanvio-factory"
description: "Issues in, reviewed pull requests out. An agent factory with skills, gates, hooks and a review agent. Works with Claude Code, Codex, Kiro and Gemini CLI, and adapts to others."
readmeQualityOk: true
url: "https://github.com/SanvioLabs/sanvio-factory"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agents", "claude-code", "codex", "harness", "kiro", "workshop"]
stars: 6
forks: 2
openIssues: 11
closedIssues: 359
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-09-23T22:18:28Z"
lastCommitAt: "2026-12-12T21:30:16Z"
lastReleaseAt: "2026-10-17T18:00:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 60
maintainers: ["patweb99", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/529252a55e102ace6f5df06971ea9dcb5d82ff6ebfd513e137e4715491dd488f/SanvioLabs/sanvio-factory"
---

# Sanvio Factory

Built and maintained by [Sanvio Labs](https://sanviolabs.com). Free under MIT.

Sanvio Factory takes issues in and turns out reviewed work. You label an issue
for the loop. An agent plans it, builds it in a checkout of its own and runs
the tests, a second agent reviews the pull request, the checks run, and you
decide whether it merges. The loop never merges a pull request unless you turn
on `auto_merge` in its `loop.json`. Then it merges only one it graded, by an
author you trust, into a branch you name, once every check has passed. What it
writes is branches, pull requests, comments and labels on GitHub, and it spends
model tokens as it works. Nothing here sends email or makes a payment.
