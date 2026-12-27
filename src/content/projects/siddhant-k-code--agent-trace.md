---
repo: "Siddhant-K-code/agent-trace"
name: "agent-trace"
description: "Before you merge an agent's pull request, see what its session did and did not prove. Local, no LLM. Reads Claude Code, Codex, Copilot, Cursor/Grok Build, Gemini CLI and OpenCode sessions, plus Entire checkpoints, git-ai notes and Agent Trace records."
readmeQualityOk: true
url: "https://github.com/Siddhant-K-code/agent-trace"
homepage: "https://siddhant-k-code.github.io/agent-trace/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-trace", "agents", "agent-observability", "ai-agents", "cli", "developer-tools", "llm-tools", "observability", "tracing", "opentelemetry"]
stars: 314
forks: 63
openIssues: 36
closedIssues: 190
watchers: 3
contributors: 35
recentReleases: 0
createdAt: "2026-03-15T08:09:45Z"
lastCommitAt: "2026-12-27T15:40:12Z"
lastReleaseAt: "2026-03-28T17:18:26Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 97
undervaluedScore: 34
maintainers: ["Siddhant-K-code", "paulosouza9", "siddhant-khare-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/1eaf172ab3c1f82bc8fc0e3a178f84af8bb872c7010b951b382bed53d1f39e24/Siddhant-K-code/agent-trace"
fundingLinks: ["GITHUB:https://github.com/Siddhant-K-code", "BUY_ME_A_COFFEE:https://buymeacoffee.com/siddhantkhare"]
discussionCount: 1
---

# agent-trace

**Before you merge an agent's pull request, see what its session did and did not prove.**

The project is agent-trace. Its package and command are `agent-strace`, with an extra `s`, after the Linux tracer `strace`. It records a coding agent's session as local files, then reads that recording for the pull request.

- [`review`](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/review.md) posts findings on the pull request.
- [`share`](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/commands.md#share) writes a privacy-minimized evidence packet for the reviewer.
- [`cognitive-debt`](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/cognitive-debt.md) shows how much agent-written code merged without review.

`agent-strace` is not the [Agent Trace](https://agent-trace.dev/) spec from Cursor and Cognition, but `review` and `cognitive-debt` [read its records and git-ai notes](https://github.com/Siddhant-K-code/agent-trace/blob/HEAD/docs/git-ai-and-agent-trace.md).
