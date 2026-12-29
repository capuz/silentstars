---
repo: "gradetwo/yanshi"
name: "yanshi"
description: "AI-native headless painting engine in Rust — every edit is an atom in a log, the picture is its fold. MCP server + WASM web viewer."
readmeQualityOk: true
url: "https://github.com/gradetwo/yanshi"
homepage: "https://yanshi.wangda.today"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [70, 24]
topics: ["ai-agent", "ai-art", "claude", "creative-coding", "digital-art", "digital-painting", "editor", "generative-art", "graphics", "headless"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-09-29T13:46:30Z"
lastCommitAt: "2026-12-29T10:50:28Z"
lastReleaseAt: "2026-12-29T08:01:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["cursoragent", "gradetwo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1395455994/095770c0-9f54-482b-b660-c45c5b0cf0a3"
discussionCount: 0
---

# Yanshi 偃师

[中文](https://github.com/gradetwo/yanshi/blob/HEAD/README.zh-CN.md) | **English**

**Yanshi is an AI-native headless painting engine: every edit is an atom appended to a log, and the picture is the fold of that log.**

**▶ Try it live — [yanshi-online.wangda.today](https://yanshi-online.wangda.today)** — the same Rust kernel
running as WebAssembly in your browser. No install, nothing to set up.

- **One kernel, two hosts.** The same Rust kernel runs natively on the server and as WebAssembly in the browser,
  so local rendering and server rendering are one implementation, not two approximations.
- **A package is self-contained.** A `.yanshi` package carries the atom log and every blob it references, and
  importing it elsewhere reproduces the picture.

An MCP server and a web viewer sit on top of that engine, so an agent and a person work on the same document — a canvas where people and AI create together.
