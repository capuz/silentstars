---
repo: "MikkoParkkola/nab"
name: "nab"
description: "Any URL in, structured text an LLM can use out: web pages, documents, feeds, pictures, audio and video. Few tokens, on your own machine. Uses your browser logins, screens pages for prompt injection, transcribes speech and reads pictures locally. One tool: CLI, MCP server and Claude Code plugin, in Rust."
readmeQualityOk: true
url: "https://github.com/MikkoParkkola/nab"
homepage: "https://mikkoparkkola.github.io/nab/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["anti-bot", "cli", "cookies", "http3", "passkeys", "rust", "url-to-markdown", "ai-agents", "asr", "claude-code"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 67
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-16T00:21:05Z"
lastCommitAt: "2026-12-27T15:29:42Z"
lastReleaseAt: "2026-03-23T19:21:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 63
maintainers: ["MikkoParkkola", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5369361fbc0a8f8930a4364129e140eba21a31327aaa9a830123b31ef795eab2/MikkoParkkola/nab"
fundingLinks: ["GITHUB:https://github.com/MikkoParkkola"]
discussionCount: 0
---

# nab

Give nab a URL and it gives back the content as structured text that an LLM can easily read: web pages, documents, feeds, pictures, audio and video, in few tokens, on your own machine. See the [vision](https://github.com/MikkoParkkola/nab/blob/HEAD/docs/vision.md).

MCP 2025-11-25 and 2026-07-28 (partial: a call that does not wait). Rust. macOS arm64 first, cross-platform.

nab is a single Rust binary that does three things very well: it **fetches** any URL as clean markdown (with your real browser cookies and anti-bot evasion), it **analyzes** any audio or video file with on-device multilingual ASR and speaker diarization, and it **watches** any URL for changes and pushes notifications when content moves. Everything runs locally. There are no API keys to set up, and nab itself never calls an online model. The output is shaped for LLM context windows.
