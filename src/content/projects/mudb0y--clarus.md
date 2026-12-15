---
repo: "Mudb0y/clarus"
name: "clarus"
description: "An Eloquence soundalike text to speech engine"
readmeQualityOk: true
url: "https://github.com/Mudb0y/clarus"
language: "C"
languages: ["C"]
languagePcts: [93]
stars: 15
forks: 5
openIssues: 3
closedIssues: 0
watchers: 3
contributors: 8
recentReleases: 1
createdAt: "2026-12-09T19:35:27Z"
lastCommitAt: "2026-12-15T17:04:06Z"
lastReleaseAt: "2026-12-12T23:17:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 38
maintainers: ["Mudb0y", "ethindp", "sclower"]
openGraphImageUrl: "https://opengraph.githubassets.com/280fbe75b2e5b457b62a69db0b8b96e0d3cd73ab45dc646b5a67ff96f0c90249/Mudb0y/clarus"
---

# Clarus

Clarus is a self-contained, MIT-licensed C11 formant text-to-speech engine. It has a small, modern C API (`include/clarus.h`, `libclarus.so.1`), supports 15 languages, and comes with a command-line tool (`clarus`), a Speech Dispatcher output module (`sd_clarus`), and an NVDA add-on for 32-bit, 64-bit and ARM64 Windows.

## Overview

- **Self-contained C11 runtime.** Written in C11 (`libc`, `libm`, and POSIX threads on Linux; Win32 threads/synchronization in `port/win32/` for Windows builds: x86, x64 and ARM64). Language lexicons, rules, inventories, and acoustic models are compiled into embedded C data packs at build time by the host compiler `clarus-datac`, so the library opens no external data files at run time and requires no Python runtime.
- **A modern C API (`include/clarus.h`).** UTF-8 in and out for every language, BCP 47 language tags, synchronous push-based synthesis with audio, marks (sample-exact), phonemes and mouth shapes delivered to a handler on the caller's thread, streaming input, SSML, user dictionaries, a thread-safe cancel, explicit status codes, and versioned symbols. `libclarus.so.1` exports 39 functions.
