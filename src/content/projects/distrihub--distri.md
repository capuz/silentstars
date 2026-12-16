---
repo: "distrihub/distri"
name: "distri"
description: "Open-source embedded agents for your end users. Powering AI-native experiences with a managed agents platform."
readmeQualityOk: true
url: "https://github.com/distrihub/distri"
homepage: "https://distri.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["a2a-protocol", "agents-sdk", "langchain", "rust-lang"]
stars: 9
forks: 5
openIssues: 11
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 4
createdAt: "2025-10-31T16:34:12Z"
lastCommitAt: "2026-12-16T16:45:13Z"
lastReleaseAt: "2026-11-26T06:50:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 83
maintainers: ["v3g42"]
openGraphImageUrl: "https://opengraph.githubassets.com/39cab6b3c88a6c1d4b5a54fd2cc6621b3d5057996dcceafaa968b4b4b0891c5a/distrihub/distri"
---

Distri is an open-source (MIT) agent server written in Rust. An agent is a markdown file; Distri runs it on any model, on your own server or on [Distri Cloud](https://app.distri.dev), and exposes it as an [A2A 1.0](https://a2a-protocol.org/) endpoint your product, your backend or a chat app can call.

## Where the agent runs

| | What you get | Where |
|---|---|---|
| **In your app** | A chat UI in your app whose agent calls your app's own functions (`cart.add`, `form.setValues`) in the signed-in user's browser or phone. | [`@distri/react`](https://www.npmjs.com/package/@distri/react), [`@distri/react-native`](https://www.npmjs.com/package/@distri/react-native), [`@distri/angular`](https://www.npmjs.com/package/@distri/angular) ([distrijs](https://github.com/distrihub/distrijs)), or one `<script src="https://embed.distri.dev/v1/embed.js">` tag on Distri Cloud |
| **Bots and channels** | The same agent answers in Telegram, WhatsApp and Discord, with alerts from scheduled workflows. | Distri Cloud |
