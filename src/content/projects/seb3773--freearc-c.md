---
repo: "seb3773/freearc-c"
name: "freearc-c"
description: "First standalone, 100% native C/C++ FreeArc archiver and extractor (Zero Haskell, Zero Wine)"
readmeQualityOk: true
url: "https://github.com/seb3773/freearc-c"
language: "C++"
languages: ["C++", "C"]
languagePcts: [48, 32]
stars: 14
forks: 2
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-01T15:33:51Z"
lastCommitAt: "2026-12-08T17:59:45Z"
lastReleaseAt: "2026-11-25T07:09:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 52
maintainers: ["seb3773"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b00f5ebb807bbc0375ab1cd8a94d4e1d4ccd15da27d7e0d96faba987b1e12f7/seb3773/freearc-c"
discussionCount: 1
---

# FreeArc Native C/C++

A modern, standalone, **100% native C/C++** implementation of the **FreeArc** (`.arc`) archive format.

---

## Background & Motivation

### The Missing C/C++ Archiver
Historically, FreeArc's archive encoder (`arc`) **never existed in C or C++**.

The original FreeArc project created by Bulat Ziganshin was divided into two fundamentally different parts:
* **The Low-Level Codecs (`Compression/`) & Extractor (`unarc`)**: Written in C/C++, serving exclusively as backend filter libraries (compiled as DLLs/SOs) and a lightweight extraction utility (`unarc`). The C/C++ codebase contained **zero archive creation, block generation, or file management logic**.
* **The Archiver (`arc`)**: A massive monolithic program written in **Haskell** (over 40,000 lines of code across `Arc.hs`, `Package.hs`, etc.). All core archiving logic—block layout, directory structuring, file sorting, solid stream grouping, CLI parsing, and encryption management—was implemented purely in Haskell and compiled with GHC 6.10 / 6.12 under 32-bit Windows back in 2008–2010.
