---
repo: "tutu-studio/PopJSON"
name: "PopJSON"
description: "Pure-Swift, zero-dependency, high-performance UTF-8 JSON parser, writer, and Codable library"
readmeQualityOk: true
url: "https://github.com/tutu-studio/PopJSON"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["codable", "json", "jsonl", "parser", "performance", "swift", "swift-package"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-13T08:37:48Z"
lastCommitAt: "2026-12-14T09:50:40Z"
lastReleaseAt: "2026-12-14T06:43:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 42
maintainers: ["tualatrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9a4a37cda15312d84d525747fd3a2b444a911f4dd4200dfbaeeaea98011b934/tutu-studio/PopJSON"
---

# PopJSON

A **pure-Swift, zero-dependency**, high-performance UTF-8 JSON parser, writer, and `Codable` library built for Apple platforms and Linux.

> **Powered by PopJSON in Production**: PopJSON is the core JSON engine behind **[PopAgent](https://popagent.ai)** — a native Swift AI agent for macOS, iOS, watchOS, and Linux — driving real-time LLM streaming responses, multi-megabyte JSONL session journals, MCP JSON-RPC frames, and high-throughput transcript replay across Apple Silicon and Linux.

PopJSON is designed from the ground up for Swift value types and Swift's ABI. **You do not need `JSONValue` or any PopJSON-specific types to get its speed**: drop `PopJSONDecoder` and `PopJSONEncoder` onto ordinary, unmodified `Codable` structs and standard Swift collections for **1.8×–6.8×** speedups over `Foundation` (and up to **16×** when opting into schemaless `JSONValue` or single-pass cursor APIs).
