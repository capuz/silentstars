---
repo: "sivchari/gomu"
name: "gomu"
description: "High-performance mutation testing tool for Go"
readmeQualityOk: true
url: "https://github.com/sivchari/gomu"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go", "golang", "mutation-testing"]
stars: 79
forks: 7
openIssues: 12
closedIssues: 37
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2025-07-14T03:09:29Z"
lastCommitAt: "2026-12-28T16:12:39Z"
lastReleaseAt: "2026-10-17T16:51:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 49
maintainers: ["sivchari"]
openGraphImageUrl: "https://opengraph.githubassets.com/8813a254c5f00ffd9a355efaf78119f14e21824de11aa9e7ce67e3e18675407d/sivchari/gomu"
---

# gomu

A high-performance mutation testing tool for Go that helps validate the quality of your test suite.

## What is Mutation Testing?

Mutation testing evaluates the quality of your test suite by introducing controlled changes (mutations) to your code and checking if your tests catch them. If a test fails when code is mutated, the mutation is "killed" (good). If tests still pass, the mutation "survived" (indicates weak tests).

## Features

### High Performance
- **Incremental Analysis**: Only test changed files with Git integration
- **Parallel Execution**: Leverage goroutines for concurrent mutation testing
- **Efficient AST Processing**: Fast Go code analysis and mutation generation

### Go-Specific Optimizations
- **Type-Safe Mutations**: Leverage Go's type system for intelligent mutations
- **Error Handling Patterns**: Specialized mutations for Go error handling
- **Interface Mutations**: Targeted interface implementation testing
