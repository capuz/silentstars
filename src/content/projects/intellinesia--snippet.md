---
repo: "intellinesia/snippet"
name: "snippet"
description: "A code-first AI agent for your terminal. Durable sessions, Mission Control, voice, and a headless daemon you steer from your phone or desktop. Bring your own model."
readmeQualityOk: true
url: "https://github.com/intellinesia/snippet"
homepage: "https://snippet.fyi"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ai-agent", "ai-coding-assistant", "claude", "cli", "coding-agent", "developer-tools", "llm", "open-source", "rust", "self-hosted"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-09T08:42:45Z"
lastCommitAt: "2026-12-19T15:46:11Z"
lastReleaseAt: "2026-08-17T08:12:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["snipextt"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcc73c09c01a322c19c5c7b8e604f656b2e8ecd90f11e16f33d78afc8999e2ad/intellinesia/snippet"
---

# snippet

A code-first agent for your terminal, with a phone and desktop app to steer it from anywhere.

`snippet` runs on your machine, works in your project and keeps every session on disk. One Rust binary provides the terminal UI and the `serve` daemon that the [companion app](https://github.com/intellinesia/snippet-app) connects to.

## Features

- Durable sessions: checkpoints, rewind and history compaction. Compacted messages stay searchable with `snippet history`.
- Memory per repository, shared by its worktrees: rules, learnings and notes.
- A small tool set: a stateful shell, one all-or-nothing file-change tool, image viewing and web search.
- Several model profiles, chosen globally or per conversation: Anthropic, OpenAI, Gemini, OpenRouter, any OpenAI-compatible endpoint, local models, or a ChatGPT subscription.
- Delegated background lanes with live progress, and detached processes for servers and watchers.
- Lead, a coordinating session that hands work to specialised agents, with optional voice.
- Remote control from Android, macOS, Linux and Windows.

## Install

```sh
curl -fsSL https://snippet.fyi/install.sh | sh
```
