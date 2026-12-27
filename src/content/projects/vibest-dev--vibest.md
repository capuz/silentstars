---
repo: "vibest-dev/vibest"
name: "vibest"
description: "Run projects, not sessions. Claude Code, Pi, Grok Build, Antigravity and OpenCode work on one project together: agents start and message each other, and the project keeps your rules, notes and issues."
readmeQualityOk: true
url: "https://github.com/vibest-dev/vibest"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [66, 21]
stars: 12
forks: 1
openIssues: 4
closedIssues: 92
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2025-09-20T04:34:40Z"
lastCommitAt: "2026-12-27T16:47:35Z"
lastReleaseAt: "2026-11-25T08:58:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 79
maintainers: ["iamdin"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3ddda8cfd3dc2d36003c2c920d7e9df2ce774a02d7c33d1390414fe3a909313/vibest-dev/vibest"
---

English | [简体中文](https://github.com/vibest-dev/vibest/blob/HEAD/README.zh-CN.md)

# Vibest

**Run projects, not sessions.** Vibest is a multi-agent harness: Claude Code, Grok Build, Pi, Antigravity and OpenCode work on one project together.

Talk to one agent. It can start others and give them work, and they write to each other, whichever coding agent each one runs. The project keeps your rules, notes and issues, so the next agent still knows them. Each agent has its own terminal, and you can open any of them and step in. A running task can move to a different coding agent without losing its messages or changing its working folder. In a Git project, agents can also run on your other machines.

Close the window and the agents keep working. Restart Vibest and the sessions and waiting messages are still there. Built on [herdr-core](https://github.com/herdrdev/herdr-core).

## Get started

On macOS or Linux, with one of these coding agents installed and signed in (Pi 0.84.3 or newer):

```sh
curl -fsSL https://github.com/vibest-dev/vibest/releases/latest/download/install.sh | sh
```
