---
repo: "sake92/deder"
name: "deder"
description: "Config based client-server JVM build tool"
readmeQualityOk: true
url: "https://github.com/sake92/deder"
homepage: "https://sake92.github.io/deder/"
language: "Scala"
languages: ["Scala"]
languagePcts: [87]
topics: ["build-tool", "java", "scala", "scalajs", "scalanative"]
stars: 21
forks: 1
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-11-14T17:55:07Z"
lastCommitAt: "2026-12-24T12:29:59Z"
lastReleaseAt: "2026-03-12T00:21:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 63
maintainers: ["sake92", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/33a14dfd7b7b2ca16f2bf15b09b4fb0d92b003b3b36f4d54ef445e7ffaa61410/sake92/deder"
---

# Deder

Config based, concurrent-first, client-server JVM build tool.

Feedback and [contributions](https://github.com/sake92/deder/blob/HEAD/CONTRIBUTING.md) are very welcome! :heart:

## Demos

### Hello world

### Watch mode

## Current status and features
- **CLI client** with shell completions
- **BSP client** with support for VSCode and IntelliJ
- **explore the build** with listing modules, tasks, and execution plans (as JSON, Mermaid or DOT graphs)
- **package** module as JAR, uber JAR, Scala.js bundle, Scala Native executable, GraalVM native executable
- **publish** module locally to ~/.m2 and to Maven Central
- executing **tests**
- **REPL** (scala and jshell)
- **watch mode** with **concurrent execution** in multiple terminals
- **import from sbt, Maven and Scala CLI**
- **web and TUI dashboards**, built in
- **OTEL** tracing support
- **plugins** support with **automatic reloading**

## Concepts
- **project** is the root of your git repo
- **module** is a "subproject", like `common`/`frontend`/`app`..
- **task** is something you can run *on a module*, like `compile`/`test`/`run`/`assembly`..
