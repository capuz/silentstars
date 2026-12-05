---
repo: "Siddhant-K-code/agent-trace"
name: "agent-trace"
description: "Local evidence and replay for coding agents: replay what happened, see what the trace could not prove, and attach safe evidence to review. Claude Code, Codex, Copilot CLI, Gemini CLI, Cursor, MCP."
readmeQualityOk: true
url: "https://github.com/Siddhant-K-code/agent-trace"
homepage: "https://siddhantkhare.com/writing/agent-observability-gap"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-trace", "agents", "strace", "agent-traces", "agent-observability", "ai-agents", "cli", "developer-tools", "llm-tools", "observability"]
stars: 120
forks: 12
openIssues: 2
closedIssues: 139
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-03-15T08:09:45Z"
lastCommitAt: "2026-12-05T19:35:58Z"
lastReleaseAt: "2026-03-28T17:18:26Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 99
undervaluedScore: 39
maintainers: ["Siddhant-K-code", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e06ac97aede00900bfefa6a1cbd73017545faa69553c5e3592eb86a9fa51d72a/Siddhant-K-code/agent-trace"
fundingLinks: ["GITHUB:https://github.com/Siddhant-K-code", "BUY_ME_A_COFFEE:https://buymeacoffee.com/siddhantkhare"]
discussionCount: 1
---

# agent-trace

**Before you merge an agent's pull request, see what its session did and did not prove.**

`agent-strace` records a coding agent's session as local files, then reads that recording for the pull request.

- [`review`](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/review.md) posts findings on the pull request.
- [`share`](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/commands.md#share) writes a privacy-minimized evidence packet for the reviewer.
- [`cognitive-debt`](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/cognitive-debt.md) shows how much agent-written code merged without review.

`agent-strace` is not the [Agent Trace](https://agent-trace.dev/) spec from Cursor and Cognition, but `review` and `cognitive-debt` [read its records and git-ai notes](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/git-ai-and-agent-trace.md).
