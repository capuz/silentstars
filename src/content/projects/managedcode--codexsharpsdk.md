---
repo: "managedcode/CodexSharpSDK"
name: "CodexSharpSDK"
description: "CLI-first .NET 10 / C# SDK for OpenAI Codex CLI with typed thread API, streamed JSONL events, structured outputs"
readmeQualityOk: true
url: "https://github.com/managedcode/CodexSharpSDK"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["codex", "csharp", "dotnet", "sdk", "sdk-dotnet", "codex-sdk", "codex-sdk-csharp"]
stars: 15
forks: 1
openIssues: 1
closedIssues: 7
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-03-05T09:22:32Z"
lastCommitAt: "2026-12-29T17:07:30Z"
lastReleaseAt: "2026-10-06T22:44:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["KSemenenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fba46361f6a4085d46500febcc955f024b2d7bec7dbb377665ecfa386ad91f8/managedcode/CodexSharpSDK"
---

# ManagedCode.CodexSharpSDK

`ManagedCode.CodexSharpSDK` is an open-source .NET SDK for driving the Codex CLI from C#.

It is a CLI-first `.NET 10 and 11 / C# 15` SDK aligned with real `codex` runtime behavior, with:
- thread-based API (`start` / `resume`)
- streamed JSONL events
- structured output schema support
- image attachments
- `--config` flattening to TOML
- NativeAOT-friendly implementation and tests on TUnit

All consumer usage examples are documented in this README; this repository intentionally does not keep standalone sample projects.

## Installation

```bash
dotnet add package ManagedCode.CodexSharpSDK
```

## Prerequisites

Before using this SDK, you must have:
- `codex` CLI installed and available in `PATH`
- a Codex CLI session authenticated through the CLI or `BeginLoginAsync` (`codex login`)

Quick check:

```bash
codex --version
codex login
```
