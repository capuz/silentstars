---
repo: "oxura/rattle-core"
name: "rattle-core"
description: "Rattle toolchain for developers and AI agents. Build native Android apps in Rattle with a UI SDK, ARM64 compiler, hot reload, language server, MCP tools and optional formal verification."
readmeQualityOk: true
url: "https://github.com/oxura/rattle-core"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["ai-agents", "antt", "code-intelligence", "formal-verification", "language-server", "lsp", "mcp", "model-context-protocol", "rattle", "static-analysis"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-19T14:04:21Z"
lastCommitAt: "2026-12-24T10:47:48Z"
lastReleaseAt: "2026-12-24T10:26:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["oxura", "antsujay"]
openGraphImageUrl: "https://opengraph.githubassets.com/38ee92bf83ec106d83405e83d460ff5e0da38566d5aab1c97717d4dd98271b40/oxura/rattle-core"
---

# <img src="https://raw.githubusercontent.com/oxura/rattle-core/HEAD/docs/rattle-core.png" width="100%" alt="Rattle Core — compiler, UI SDK and language server">

**Write Android apps in [Rattle](https://github.com/oxura/rattle-core/blob/HEAD/language/rattle/), from business logic to UI.** Run `rattle build apk` for a signed ARM64 debug APK without a Gradle project. The same compiler powers editor navigation, semantic search and checked edits for AI agents.

[Quick start](#quick-start) · [**AI agents: start here**](https://github.com/oxura/rattle-core/blob/HEAD/AGENTS.md) · [Atlas example](https://github.com/oxura/rattle-core/blob/HEAD/examples/atlas/) · [Editor setup](https://github.com/oxura/rattle-core/blob/HEAD/docs/lsp.md) · [Benchmark data](https://github.com/oxura/rattle-core/blob/HEAD/ports/android/bench/rc.8.json)

## Android benchmarks · rc.8

**12.4 ms from a label edit to a signed APK.** For the same change in [Level](https://github.com/oxura/rattle-core/blob/HEAD/ports/android/bench/level.rt), Gradle continuous builds took **16×** as long with Java Views, **45.5×** with Kotlin Views and **57.2×** with Jetpack Compose.
