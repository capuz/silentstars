---
repo: "andreypopp/kido"
name: "kido"
description: "Kido is an integrated development environment, which takes a terminal-first approach."
readmeQualityOk: true
url: "https://github.com/andreypopp/kido"
homepage: "https://kido.tools"
language: "TypeScript"
languages: ["TypeScript", "Rust", "Swift"]
languagePcts: [34, 29, 23]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-18T07:43:26Z"
lastCommitAt: "2026-12-30T11:08:37Z"
lastReleaseAt: "2026-12-29T11:21:30Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 83
undervaluedScore: 52
maintainers: ["andreypopp"]
openGraphImageUrl: "https://opengraph.githubassets.com/679cfa7cef3bdb64f93c3bf7d95a4c5553292d601e2ff803bbad4f9e1ebf3a71/andreypopp/kido"
---

# Kido

A terminal server for coding agents. It supports pi and Claude Code.

Website: <https://kido.tools>

Kido runs `ko`, its server and command-line client. ko holds the
terminal of every terminal pane, collects the status of every agent and shell,
and runs agents as subagents of each other. Kido.app is the native
macOS client. koa is Kido's own agent harness, built on pi's packages: it
shows its session as a page in a pane and has subagents, messages between
agents, background commands and a memory. It needs no installed pi. kodiff is a review page for a diff: comments on its lines
go to an agent as one prompt. koapp is a tool of its own: it builds and runs
TypeScript apps whose page shows in a pane.

## Install

```sh
brew install andreypopp/tap/ko
```

Kido.app, the macOS client:

```sh
brew install --cask andreypopp/tap/kido-app
```

koa, the agent harness (Node 24 or later):

```sh
brew install andreypopp/tap/koa
```
