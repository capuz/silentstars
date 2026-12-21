---
repo: "MaskingTechnology/jitar"
name: "jitar"
description: "Distributed runtime for JavaScript and TypeScript"
readmeQualityOk: true
url: "https://github.com/MaskingTechnology/jitar"
homepage: "https://jitar.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["full-stack", "microservices", "typesafety", "typescript", "api-automation", "backend", "framework-agnostic", "intellisense", "platform-agnostic", "rpc"]
stars: 169
forks: 14
openIssues: 36
closedIssues: 327
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2022-10-07T19:23:53Z"
lastCommitAt: "2026-12-21T14:40:59Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 92
undervaluedScore: 44
maintainers: ["petermasking", "basmasking", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/547491741/9db26caa-af43-40ec-9782-6f2867dba39c"
discussionCount: 1
---

# Jitar

**A distributed runtime for full-stack JavaScript and TypeScript applications.**

Build your application as a (modular) monolith. Decide by configuration where each part runs (browser, server, or several servers) and change that decision later without rewriting code.

[Website](https://jitar.dev) · [Documentation](https://docs.jitar.dev) · [Examples](https://github.com/MaskingTechnology/jitar/blob/HEAD/examples/README.md) · [Discord](https://discord.gg/Bqwy8azp5R) · [Introduction video](https://www.youtube.com/watch?v=BMgJ4wZbCWg)

> **Note**
>
> Jitar is pre-1.0. The API and configuration format may still change between minor versions. See the [roadmap](https://github.com/MaskingTechnology/jitar/blob/HEAD/ROADMAP.md) for what's left before 1.0, and the [changelog](https://github.com/MaskingTechnology/jitar/blob/HEAD/CHANGELOG.md) for what changed.

## Why Jitar?

In most full-stack projects, the line between client and server is built into the code: HTTP endpoints, API clients, DTOs and routing all have to be written and kept in sync. Moving a function from one side to the other, or splitting a backend into services, means refactoring.
