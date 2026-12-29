---
repo: "wheregmis/threadlane"
name: "threadlane"
description: "Threadlane runs command-line coding agents (Claude Code and Codex) on your own machines: a hub queues your messages per project, a runner works them through the agent, and replies come back through a feed"
readmeQualityOk: true
url: "https://github.com/wheregmis/threadlane"
homepage: "https://wheregmis.github.io/threadlane/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 31
forks: 6
openIssues: 0
closedIssues: 238
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-07-23T20:25:35Z"
lastCommitAt: "2026-12-29T17:36:41Z"
lastReleaseAt: "2026-08-19T00:34:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 46
maintainers: ["wheregmis", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5665d245abdb1207835b7cadfb98d5a1c93af5d56f32971b7c6bb26e6b5cff5/wheregmis/threadlane"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/wheregmis"]
discussionCount: 0
---

Run Codex, Claude Code, OpenCode and Antigravity as a team, on the Macs and Linux boxes you already own.

Threadlane is a desktop app and a terminal command, written in [Blood](https://github.com/anomalyco/blood). You talk to a project's agents in plain words. They propose tasks, and each task runs in its own Git worktree with the agent CLIs and logins you already have. New projects start in **Auto**. Agents can start eligible goal plans and review changes and GitHub updates. GitHub writes still need your approval in Inbox.

Set the default and maximum for your space under **Settings → Agent autonomy**. Open **Approvals** in a project to change its mode or turn individual features off. Auto uses your agent quota and can send project data to the configured providers.

## Install

For Macs with Apple silicon and macOS 15 or later, and for Linux with glibc 2.38 or later on x86_64 or arm64:

```sh
curl -fsSL https://raw.githubusercontent.com/wheregmis/threadlane/main/blood/install.sh | sh
```
