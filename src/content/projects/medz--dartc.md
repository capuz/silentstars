---
repo: "medz/dartc"
name: "dartc"
description: "A native Dart compiler written in Dart."
readmeQualityOk: true
url: "https://github.com/medz/dartc"
language: "Dart"
languages: ["Dart"]
languagePcts: [97]
stars: 52
forks: 2
openIssues: 54
closedIssues: 159
watchers: 1
contributors: 4
recentReleases: 8
createdAt: "2026-10-26T02:23:45Z"
lastCommitAt: "2026-12-22T08:52:51Z"
lastReleaseAt: "2026-12-12T02:04:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 39
maintainers: ["medz", "necessarylion", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa1167a3577f50e55211341e10d5905ffc3b741495b13428e1c79fd2515db034/medz/dartc"
fundingLinks: ["GITHUB:https://github.com/medz"]
---

# dartc

### Dart in. Native code out.

A native Dart compiler written in Dart.<br>
Build standalone programs and C-compatible libraries.

[Get started](#get-started) · [Examples](#your-first-program) · [Platforms](#supported-platforms) · [Documentation](#documentation)

---

## Write Dart. Build native.

Turn supported Dart code into a program you can distribute or a library another application can call.

| Build a program | Export a function | Choose an output |
| --- | --- | --- |
| Produce a standalone executable. | Expose a C-compatible interface with a generated C/C++ header. | Create executables, object files, static libraries or shared libraries. |

The compiler, assembler and linker are implemented in Dart. Building native outputs does not require a separate C compiler or linker.

Some unsupported features are rejected at compile time; some library operations compile but throw when called. See the [release checks and limits](#know-what-to-expect).

## Get started

### Install dartc

Download the compiler for your machine from [Releases](https://github.com/medz/dartc/releases/latest).
