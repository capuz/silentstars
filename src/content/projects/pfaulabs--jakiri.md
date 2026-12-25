---
repo: "PfauLabs/jakiri"
name: "jakiri"
description: "Compiler-backed Java linter on javac — catches cross-module bugs and AI slop."
readmeQualityOk: true
url: "https://github.com/PfauLabs/jakiri"
language: "Java"
languages: ["Java"]
languagePcts: [97]
topics: ["ai-slop", "code-quality", "coding-agents", "deterministic", "gradle", "java", "linter", "semantic-analysis", "static-analysis", "deslop"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 37
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-16T10:39:56Z"
lastCommitAt: "2026-12-25T10:56:46Z"
lastReleaseAt: "2026-12-17T19:19:10Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 60
maintainers: ["salatmaster", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1499087232/e957b50e-c0e9-414c-abf2-29c618724b85"
---

> **`./gradlew check` passes. `javac -Xlint` is silent. Every test is green — and cross-module bloat still ships.**

`javac`, Error Prone, and Checkstyle inspect one file at a time. Regex and tree-sitter linters cannot resolve inheritance hierarchies, Lombok-generated members, annotation processors, or Spring and Jakarta entry points. LLM reviewers are slow, pricey, and say something different on every run.

**jakiri** reads your Gradle or Maven (3.x and 4.x) build model, compiles every main and test source set in memory with `javac`, merges the full symbol and call graph, and **proves cross-module defects and AI-generated bloat deterministically**:
