---
repo: "xcxlang-org/xcx"
name: "xcx"
description: "XCX is a statically typed backend programming language with a Cranelift-based method JIT, bytecode VM, coroutines, built-in HTTP, SQLite, and JSON, compiled and runtime written in Rust."
readmeQualityOk: true
url: "https://github.com/xcxlang-org/xcx"
homepage: "https://xcxlang.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["bytecode", "jit", "language-runtime", "programming-language", "programminglanguage", "sqlite", "virtual-machine", "backend-language"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-03-17T19:30:33Z"
lastCommitAt: "2026-12-21T21:28:24Z"
lastReleaseAt: "2026-09-03T17:54:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 66
maintainers: ["Heisenberg7312"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1184637505/81e162c7-8b15-4dd3-9c0f-d3c496734ab4"
discussionCount: 2
promoted: true
postedAt: "2026-12-21T20:00:09.201Z"
---

XCX is a statically typed language for backend services and command-line tools.
It includes HTTP, SQLite, JSON, SMTP, cryptography, file I/O and cooperative fibers.

**XCX 5.0a is the current release (December 20, 2026).**
The `a` is the first letter in the release sequence, not an alpha label.
See the [versioning scheme](https://github.com/xcxlang-org/xcx/blob/HEAD/VERSIONING.md#letter-scheme-current).
Follow the [4.4.1 to 5.0a migration guide](https://github.com/xcxlang-org/xcx/blob/HEAD/documentation/migration_4_4_1_to_5_0a.md)
before upgrading an existing project.

## Getting started

Download the installer for your operating system and architecture from
[GitHub Releases](https://github.com/xcxlang-org/xcx/releases). After installing,
run `xcx --version`. On Windows, use `xcx-uninstall.exe` to uninstall.

Save this as `hello.xcx`.

```xcx
>! "Hello, world!";
```

Run it with `xcx hello.xcx`. Run `xcx` on its own to open the
[interactive shell](https://github.com/xcxlang-org/xcx/blob/HEAD/documentation/cli-reference/repl-shell.md).

## HTTP and SQLite example

Save this as `server.xcx` and run `xcx server.xcx`.
