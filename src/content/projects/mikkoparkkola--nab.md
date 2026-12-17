---
repo: "MikkoParkkola/nab"
name: "nab"
description: "Token-lean web microfetch for LLM agents: any URL → clean markdown via CLI, MCP server, and Claude Code plugin. Real browser-cookie auth, passkeys, anti-bot reach, on-by-default prompt-injection defense, plus on-device multimodal ASR/OCR. A single Rust binary — not a browser."
readmeQualityOk: true
url: "https://github.com/MikkoParkkola/nab"
homepage: "https://crates.io/crates/nab"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["anti-bot", "cli", "cookies", "http3", "passkeys", "rust", "url-to-markdown", "ai-agents", "asr", "claude-code"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 66
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-16T00:21:05Z"
lastCommitAt: "2026-12-17T22:01:35Z"
lastReleaseAt: "2026-03-23T19:21:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 62
maintainers: ["MikkoParkkola", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4107c30d85b1b82bc84633ae88da3cbfd0517867f9ae811f9d9f49b76ff28fe/MikkoParkkola/nab"
fundingLinks: ["GITHUB:https://github.com/MikkoParkkola"]
discussionCount: 0
---

# nab

Token-optimized web fetcher + multilingual ASR + URL watcher. MCP 2025-11-25 and 2026-07-28 (partial: a call that does not wait). Rust. macOS arm64 first, cross-platform.

nab is a single Rust binary that does three things very well: it **fetches** any URL as clean markdown (with your real browser cookies and anti-bot evasion), it **analyzes** any audio or video file with on-device multilingual ASR and speaker diarization, and it **watches** any URL for changes and pushes notifications when content moves. Everything runs locally. There are no API keys to set up by default. The output is shaped for LLM context windows.
