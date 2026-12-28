---
repo: "tmyt/dotkt"
name: "dotkt"
description: "Kotlin/CLR compiler. This compiler vibing with Claude and Codex. Not recommended for production usage."
readmeQualityOk: true
url: "https://github.com/tmyt/dotkt"
language: "C#"
languages: ["C#", "Kotlin"]
languagePcts: [52, 42]
stars: 10
forks: 4
openIssues: 11
closedIssues: 1320
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-07-13T15:18:18Z"
lastCommitAt: "2026-12-28T07:55:45Z"
lastReleaseAt: "2026-10-12T06:46:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 61
maintainers: ["tmyt", "IceCream-QAQ"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6c69a370d0743877db735d8f122ca1802afc515f095ed49c9a8011edc638ec6/tmyt/dotkt"
---

# DotKt — Kotlin for .NET

DotKt is an independent project built for fun. It is not affiliated with JetBrains, Google, or Microsoft.

DotKt compiles Kotlin source into .NET assemblies. You can import types from .NET
libraries, call them from Kotlin, and reference the resulting DLL from another
Kotlin or C# project. Java runs the Kotlin compiler at build time. Your application
runs on the CLR without a JVM.

```kotlin
import System.IO.File

suspend fun main() {
    val lines = File.ReadAllLinesAsync("Program.kt").await()
    val count = lines.count { it.isNotBlank() }
    println("$count non-blank lines")
}
```

Here, `ReadAllLinesAsync` is a .NET method, `await()` suspends the Kotlin coroutine
until the task completes, and `count` comes from the Kotlin standard library.

> **Warning**
>
> DotKt is experimental. Compiler metadata and the internal ABI can change between
> releases. When upgrading, rebuild your Kotlin libraries and their consumers with
> the same SDK. See the [changelog](https://github.com/tmyt/dotkt/blob/HEAD/CHANGELOG.md) for public API changes.
