---
repo: "medz/dartc"
name: "dartc"
description: "A native Dart compiler written in Dart."
readmeQualityOk: true
url: "https://github.com/medz/dartc"
language: "Dart"
languages: ["Dart"]
languagePcts: [99]
stars: 53
forks: 2
openIssues: 14
closedIssues: 288
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-26T02:23:45Z"
lastCommitAt: "2026-12-26T12:01:28Z"
lastReleaseAt: "2026-12-24T21:35:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 41
maintainers: ["medz", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/34b06d6276d4376be6b964030cf8612058ef65ca2700ca0db9f2e68cbed32eb5/medz/dartc"
fundingLinks: ["GITHUB:https://github.com/medz"]
---

# dartc

### Dart in. Native code out.

A native Dart compiler written in Dart.<br>
Build standalone programs and C-compatible libraries.

[Install](#get-started) · [First program](#your-first-program) · [Platforms](#supported-platforms) · [Documentation](#documentation)

---

## ✨ Why dartc

- 📦 **Small programs.** A program holds what it uses. It needs no Dart SDK or runtime to run.
- 🔗 **Libraries for C.** Export Dart functions as object files, static or shared libraries, with a generated C/C++ header.
- 🧰 **One tool.** The compiler, assembler and linker are written in Dart. No C compiler or linker is needed.
- 🌍 **Cross-compiles.** `--target` builds for macOS, Linux, Windows, iOS and Android.

Some unsupported features are rejected at compile time; some library operations compile but throw when called. See the [release checks and limits](#know-what-to-expect).

## 📥 Install

**macOS and Linux**

```sh
curl -fsSL https://raw.githubusercontent.com/medz/dartc/main/install.sh | sh
```

**Windows** (PowerShell)

```powershell
irm https://raw.githubusercontent.com/medz/dartc/main/install.ps1 | iex
```
