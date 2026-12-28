---
repo: "MartinAndreev/conduit"
name: "conduit"
description: "Spec-driven orchestration for coding-agent teams: refine requirements into contracts, run isolated specialist agents in parallel, and review live diffs in a terminal TUI."
readmeQualityOk: true
url: "https://github.com/MartinAndreev/conduit"
homepage: "https://martinandreev.github.io/conduit/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-10T21:40:14Z"
lastCommitAt: "2026-12-28T14:30:25Z"
lastReleaseAt: "2026-07-15T06:51:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 14
maintainers: ["MartinAndreev"]
openGraphImageUrl: "https://opengraph.githubassets.com/5384ccae5337a5d7a3b16c1d936a317896269bc8c6faf5ef14a74a5a14c3d4d0/MartinAndreev/conduit"
---

Conduit is a desktop app and a terminal UI for working with several coding agents at once. You give each
agent a role, put them in one chat, and they work on your repository in parallel, each in its own Git
worktree. You read the diffs, answer what needs your approval, and press merge.

It runs on your computer and starts the agent programs you already have, with the accounts they are signed
in to.

## What it does

- **Bots with roles.** An assistant, architect, coder, reviewer and tester are included. Each has its own
  harness, model, skills and memory. Edit them or add your own.
- **One chat for the team.** Mention a bot to give it work. Bots also ask each other questions and hand work
  over, even when they run on different harnesses.
- **A worktree for each bot.** Changes stay apart until you merge them back into the thread's branch.
- **The whole job in one window.** Editor, diffs, shared terminals, a browser the bots can use, notes and
  project memory.
- **Your board.** Issues, pull requests, CI logs and review comments sit next to the threads that work on them.
- **Work that starts without you.** Run a bot on a schedule or when something happens, such as failed CI.
