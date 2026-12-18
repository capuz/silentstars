---
repo: "wan-huiyan/agent-traffic-control"
name: "agent-traffic-control"
description: "Coordination toolkit for parallel Claude Code sessions sharing one repo — issue-pickup claim protocol, worktree isolation pitfalls, parallel-PR conflict recovery, subagent integrity, and squash/merge mechanics. 61 skills, Pattern B multi-skill plugin."
readmeQualityOk: true
url: "https://github.com/wan-huiyan/agent-traffic-control"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["claude-code", "claude-code-plugin", "claude-code-skill", "git-worktree", "multi-agent", "parallel-agents", "pr-workflow", "squash-merge"]
stars: 5
forks: 0
openIssues: 10
closedIssues: 7
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-08T18:47:26Z"
lastCommitAt: "2026-12-18T15:09:29Z"
lastReleaseAt: "2026-08-06T14:12:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 30
maintainers: ["wan-huiyan", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/51fe7b313b488419674ed41f954fbe9849b40de2e8c6928cb0b682ba649f7589/wan-huiyan/agent-traffic-control"
---

# Agent Traffic Control

A coordination toolkit of 123 [Claude Code](https://claude.com/claude-code) skills — plus one installable hook — for **running multiple parallel sessions against the same repo without collisions, stranded work, or rebase loops**: issue-pickup claim protocol, worktree & session-isolation pitfalls, parallel-PR conflict recovery, subagent-integrity edge cases, and the squash/merge mechanics that bite when multiple PRs converge on the same branch.

## When to reach for this toolkit

- You routinely run **2+ Claude Code sessions in parallel** against the same repo (worktrees, separate terminals, scheduled overnight loops, or sandbox + main).
- You've seen **two sessions independently start work on the same issue**, **PRs collide on rebase**, **subagent reports look complete but the PR never merged**, **a worktree's index goes corrupt right after committing in a sibling**, or **GitHub squash-merge auto-closes only one issue out of three you listed in the PR body**.
- You want **upstream prevention** at the issue-pickup boundary plus **downstream recovery** for the failure modes that still slip through.
