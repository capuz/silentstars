---
repo: "Asaicraft/Akbura"
name: "Akbura"
description: "Akbura is a UI library for building applications using a declarative, component-based language."
readmeQualityOk: true
url: "https://github.com/Asaicraft/Akbura"
language: "C#"
languages: ["C#"]
languagePcts: [96]
stars: 28
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 6
createdAt: "2025-11-20T10:47:34Z"
lastCommitAt: "2026-11-30T19:30:18Z"
lastReleaseAt: "2026-09-11T08:36:55Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 57
maintainers: ["2Xpro-pop"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4d646309ddda55046bfe32f97979a155e21c5c05a0bfc5dceb35757a1e16e53/Asaicraft/Akbura"
discussionCount: 0
---

# Akbura

Akbura is an experimental declarative UI language and compiler for .NET and Avalonia, with reactive state and typed styling through AKCSS.

The `Akbura` package includes BlackSilence, the production incremental compiler.

> **Warning**
>
> Akbura is under active development. Syntax and APIs may change.

## Getting started

Use .NET SDK 10.0.400 or later (Roslyn 5.9 or later).

Install the current Akbura templates from NuGet:

```bash
dotnet new install Akbura.Templates::12.0.4-beta.7.1
```

Create and run an Avalonia desktop application:

```bash
dotnet new akbura.app -n MyApp
cd MyApp
dotnet run
```

The template includes Akbura, AKCSS, Debug diagnostics, and optional dependency
injection. Use `--di Microsoft.Extensions.DependencyInjection` or
`--di Splat.Locator` when creating the project to select a DI provider.

To add Akbura to an existing Avalonia project instead, install the package and
create a component with the item template:

```bash
dotnet add package Akbura --version 12.0.4-beta.7.1
dotnet new akbura.component -n Counter --namespace MyApp.Components -o Components
```
