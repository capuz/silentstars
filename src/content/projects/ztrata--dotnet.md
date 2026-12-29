---
repo: "ztrata/dotnet"
name: "dotnet"
description: "Batteries-included framework built on .NET bringing an ecosystem full of delightful tools that are supercharged for developer happiness and productivity."
readmeQualityOk: true
url: "https://github.com/ztrata/dotnet"
language: "C#"
languages: ["C#"]
languagePcts: [93]
stars: 6
forks: 0
openIssues: 74
closedIssues: 15
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-24T05:55:18Z"
lastCommitAt: "2026-12-29T13:37:45Z"
lastReleaseAt: "2026-12-28T01:39:20Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 82
undervaluedScore: 37
maintainers: ["khabubuphathu"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ca43135ca9c403a66bdc420fd86001fb9647dbce77e64ad5a92b5677830a6fe/ztrata/dotnet"
---

# Ztrata

**Ztrata** is a batteries-included web framework built on ASP.NET Core—a web ecosystem full of delightful tools that are supercharged for developer happiness and productivity.

By replacing runtime reflection with a unified **C# Incremental Source Generator**, Ztrata delivers the expressive, convention-over-configuration developer experience of frameworks like Laravel, Rails, or Next.js—while preserving ASP.NET Core’s raw speed.

## Core Pillars

- **File-Based Routing (`Routes/`):** Drop a file into `Routes/` (such as `Routes/Users/[Id].cs`), define static HTTP verb handlers (`Get`, `Post`, `Delete`), and Ztrata maps your endpoints at compile time without manual `Map*` calls or attributes.
- **Zero-Boilerplate Auto-DI:** Annotate services with lightweight markers like `[Scoped]`, `[Singleton]`, or `[Transient]`, and Ztrata wires up your dependency injection container automatically at compile time.
- **Built-In Background Queues (`IShouldQueue`):** Implement `IShouldQueue` on any job class, call `.DispatchAsync()`, and the built-in background worker runs it with its services injected.
