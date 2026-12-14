---
repo: "gethrbr/harbor"
name: "harbor"
description: "Memory and guardrails for AI coding agents"
readmeQualityOk: true
url: "https://github.com/gethrbr/harbor"
homepage: "https://gethrbr.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai-agents", "claude-code", "codex", "coding-agents", "cursor", "developer-tools", "github-copilot", "guardrails", "llm", "local-first"]
stars: 90
forks: 8
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-01T14:14:30Z"
lastCommitAt: "2026-12-13T22:03:31Z"
lastReleaseAt: "2026-12-10T11:19:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 41
maintainers: ["shoustak", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/52c612a5b44c4f401c4290925851b210dad159838de588a108170e2d0fd26830/gethrbr/harbor"
discussionCount: 1
---

Harbor Code runs the coding agents on your machine in one app, and gives them one memory. Correct
Claude Code once, and Codex follows the same rule in its next chat.

It works with Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and OpenCode. If an agent is
set up on your computer, Harbor connects it.

## What you get

- **One memory for all of them.** A rule you teach one agent reaches the others, and what an agent
  learns in a session waits for you to keep or drop.
- **Your agents in one place.** Every chat on this computer in one list, whether you started it in
  Harbor or in a terminal. Start a new one with any agent and model.
- **Switch agents mid-chat.** Out of credits, or want Codex's take? Move the chat to another agent,
  and the chat so far and the rules come along.
- **Guardrails.** `git push --force`, `rm -r`, `git reset --hard`: Harbor stops them before they
  run, in every agent, with the reason you wrote.
- **Rules that agree.** Harbor finds the rules files, memories and skills your agents read, and
  points out the ones that repeat, disagree or reach only some agents, with one fix and an Undo each.
