---
repo: "magichourhq/magic-hour-rust"
name: "magic-hour-rust"
description: "Rust library for the Magic Hour API."
readmeQualityOk: true
url: "https://github.com/magichourhq/magic-hour-rust"
homepage: "https://docs.magichour.ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["magic-hour-sdk", "ai-audio", "ai-image", "ai-video", "generative-ai", "rust", "face-swap", "image-to-video", "text-to-video"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2024-11-14T01:46:50Z"
lastCommitAt: "2026-12-26T20:39:36Z"
lastReleaseAt: "2024-12-06T18:21:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 71
maintainers: ["magic-hour-sdk-bot[bot]", "davidhu2000", "runshouse"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d2fedb8f39f1127b246018ef8f439096e7ffa5f1fc2c05c7df38650b6e9118e/magichourhq/magic-hour-rust"
---

# Magic Hour Rust SDK

Magic Hour provides an API (beta) that can be integrated into your own application to generate videos and images using AI.

Webhook documentation can be found [here](https://magichour.ai/docs/webhook).

If you have any questions, please reach out to us via [discord](https://discord.gg/JX5rgsZaJp).

## Install

```
cargo add magic_hour
cargo add tokio --features full
```

## Usage

[Generate an API key](https://magichour.ai/developer), then save this as `src/main.rs`:
