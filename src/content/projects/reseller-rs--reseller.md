---
repo: "reseller-rs/reseller"
name: "reseller"
description: "A self-hosted, OpenAI-compatible API reseller platform written in Rust. Proxy language, text-to-speech, and speech-to-text requests; issue customer keys; meter usage; sell prepaid credit; and manage everything from an embedded web workspace."
readmeQualityOk: true
url: "https://github.com/reseller-rs/reseller"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["ai", "chatgpt", "claude", "deepseek", "llm", "llms", "openai", "openai-api", "openai-compatible", "qwen"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-09-13T18:44:57Z"
lastCommitAt: "2026-12-26T23:41:05Z"
lastReleaseAt: "2026-11-21T20:21:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 51
maintainers: ["g-o-o-d-b-o-y"]
openGraphImageUrl: "https://opengraph.githubassets.com/322b1085191c272a1141a96157151126240f503b36b08b9a20f45588d20ec3dc/reseller-rs/reseller"
---

reseller is a self-hosted, OpenAI-compatible API reseller written in Rust. Point it at your upstream model providers, then sell access as subscriptions with a monthly usage quota plus top-ups. It proxies language, speech, transcription, and image requests, issues customer keys, meters every request, and serves a white-label web workspace from the same binary.

## Features

| Area | What you get |
|---|---|
| **Proxy** | Streaming JSON, SSE, audio, multipart uploads, and WebSocket (realtime) transport |
| **[Routing](https://github.com/reseller-rs/reseller/blob/HEAD/docs/routing.md)** | Any number of OpenAI-compatible providers, several routes per model, budgets per route and provider, balanced or ordered selection, failover, circuit breakers, and cooldowns learned from upstream hints |
