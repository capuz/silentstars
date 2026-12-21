---
repo: "NotExenis/Sennit"
name: "Sennit"
description: "A lightweight, native code editor written in Rust (gpui) with a built-in AI chat. It drives the official Claude and Cursor CLIs, so you can use several accounts, keep one shared chat history, and never hand over an API key. Includes SSH remote editing, an integrated terminal, and a sandboxed extension system."
readmeQualityOk: true
url: "https://github.com/NotExenis/Sennit"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-12-16T14:27:16Z"
lastCommitAt: "2026-12-21T11:01:01Z"
lastReleaseAt: "2026-12-21T00:13:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["NotExenis", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/91ae4df4359537516f470d75ef83f35e18f97d5668988be1d282fba6730680c5/NotExenis/Sennit"
---

# Sennit

  No API keys: it runs the official CLIs you already pay for.

A fast, native code editor with a built-in AI chat, written in Rust. It does not talk to any
AI service itself: it drives the command-line tools you already have (`claude`, `cursor-agent`, `codex`)
as subprocesses, each signed in under your own account. That lets you keep **several
accounts** (for example two Claude subscriptions, a Cursor one and a ChatGPT one) and **one shared chat
history** across all of them, switching explicitly whenever you like.

> **Status: early.** Expect rough edges and breaking changes.
> - **Linux:** mostly tested. It is developed and used daily there.
> - **Windows:** builds and has a download, but is **untested**: it has not been run yet.
> - **macOS:** builds and has a download, but is **untested**: it has not been run yet.
>
> Details per feature are under [Platforms](#platforms).
> The app was called `claude-ide` before; the release files and the data folder still use
> that name.
