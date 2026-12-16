---
repo: "johnsonlee/graphite"
name: "graphite"
description: "Structured codebase context for LLMs"
readmeQualityOk: true
url: "https://github.com/johnsonlee/graphite"
homepage: "http://johnsonlee.io/graphite/"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [56, 32]
topics: ["android", "bytecode", "code-graph", "cypher", "developer-tools", "jvm", "mcp", "static-analysis", "ai-agents", "code-intelligence"]
stars: 80
forks: 27
openIssues: 1
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-24T07:28:51Z"
lastCommitAt: "2026-12-16T02:05:50Z"
lastReleaseAt: "2026-04-12T03:56:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 45
maintainers: ["johnsonlee"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba3d01a355a81ae43d92f051ffe3f58155689f7bedb9d93e6649ba91d65b6d97/johnsonlee/graphite"
---

# Graphite

English · [简体中文](https://github.com/johnsonlee/graphite/blob/HEAD/README.zh.md)

**Structured codebase context for LLMs.** Graphite builds queryable program graphs from JVM bytecode, compiled JavaScript artifacts, and Swift/Objective-C projects — so AI agents can understand your codebase without reading every file.

[Production scale](#production-scale) · [Run the demo](https://github.com/johnsonlee/graphite/blob/HEAD/docs/quickstart-demo.md) · [Quick start](#quick-start) · [Connect an AI agent](#mcp-integration) · [Kotlin API](#kotlin-api)

**64 graphs · 19.4M nodes · 20.4M edges.** Explore class relationships within a
loaded corpus of Android, Tika, Hive, and Kotlin compiler bytecode.
[Reproduce this view](https://github.com/johnsonlee/graphite/blob/HEAD/docs/public-scale-demo.md).

## The Problem

LLMs working with code face a fundamental constraint: **a codebase can exceed
what fits in a single prompt.** Finding a method is only the beginning. To answer “which
constants reach this API?” or “what calls this method?”, an agent must connect
information spread across callers, fields, types, and dependencies.
