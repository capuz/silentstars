---
repo: "raulgomis/dynamic-java-compiler"
name: "dynamic-java-compiler"
description: "Dynamic Java Compiler - Compile Java Code Snippets on demand from text sources"
readmeQualityOk: true
url: "https://github.com/raulgomis/dynamic-java-compiler"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 21
forks: 8
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2017-01-22T23:20:52Z"
lastCommitAt: "2026-12-05T12:27:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 65
undervaluedScore: 33
maintainers: ["raulgomis"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb43726189449fa592e1a57f8713c4adb689a8f94435aac34871fa2c70e41176/raulgomis/dynamic-java-compiler"
---

# Dynamic Java Compiler

Compile Java source held in a string and load the resulting class directly into
the running JVM.

Dynamic Java Compiler wraps the standard Java compiler, an in-memory file
manager, and a dedicated class loader behind a small API. Source and generated
bytecode stay in memory, so callers do not need to manage temporary `.java` or
`.class` files.

## Features

- Compiles Java source at runtime using the JDK compiler
- Loads generated classes without writing bytecode to disk
- Supports packages, imports, and nested classes
- Returns structured compiler diagnostics on failure
- Has no runtime dependencies outside the JDK

## Requirements

- Java 17 or later
- A full JDK that includes the system Java compiler

The project is compiled with `maven.compiler.release=17`, so its bytecode
remains compatible with Java 17 while builds can run on newer JDKs. A minimal
runtime image without the `jdk.compiler` module cannot perform dynamic
compilation.

## Quick start

Create the source code to compile:
