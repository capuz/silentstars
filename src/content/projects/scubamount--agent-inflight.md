---
repo: "scubamount/agent-inflight"
name: "agent-inflight"
description: "Shared handoff file for AI coding agents: tracks unpushed, unrestarted and half-done work across sessions and harnesses, with live session status. Stdlib Python."
readmeQualityOk: true
url: "https://github.com/scubamount/agent-inflight"
homepage: "https://scubamount.github.io/agent-inflight/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["agent-coordination", "ai-agents", "claude-code", "cli", "coding-agents", "developer-tools", "llm", "python", "session-handoff"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-30T21:24:45Z"
lastCommitAt: "2026-12-27T07:43:52Z"
lastReleaseAt: "2026-10-07T04:54:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 44
maintainers: ["scubamount"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1398754639/6856f9e1-e2fd-44f8-ad5d-bb4851803f95"
---

# agent-inflight

**Open a new chat and ask “Where did we leave off?”** With the plugin enabled, Claude Code, Codex or Hermes starts each session with a brief from one local Markdown file. You don’t have to paste the previous conversation or run a command to load it.

Close Claude Code with an uncommitted file. Start Codex in the same repo. It can flag the unfinished change, but Git can’t tell it you wanted a review. Save “Review the diff” as the next step and it appears in the brief. [Hand off the review](#hand-off-the-review) to transfer ownership too.

[Connect your agent](#connect-an-agent) · [Watch a handoff](https://scubamount.github.io/agent-inflight/#demo) · [Open the local walkthrough](https://github.com/scubamount/agent-inflight/blob/HEAD/docs/index.html)

**What runs automatically?** The plugins provide the brief. Claude Code and Codex also check recorded repos for Git work they can attribute to a past session. The check has a time limit and skips ambiguous changes. Hermes restores the brief after context compression; its Git audit is separate. A brief never transfers ownership by itself.
