---
repo: "otonomy/vampire-decomp"
name: "vampire-decomp"
description: "Vampire: The Masquerade - Bloodlines decompilation"
readmeQualityOk: true
url: "https://github.com/otonomy/vampire-decomp"
language: "C++"
languages: ["C++"]
languagePcts: [98]
stars: 29
forks: 5
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-11-21T10:44:18Z"
lastCommitAt: "2026-11-29T12:25:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 30
maintainers: ["otonomy"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ea70c617f81d90fca468fae3a5ad9e639244bcb83410d7fdd856a9259028b14/otonomy/vampire-decomp"
---

# Vampire: The Masquerade – Bloodlines: `vampire.dll` decompilation

This repository rebuilds `vampire.dll`, the game-code DLL of *Vampire: The Masquerade – Bloodlines* (Troika Games,
2004, patch 1.2), from C++ source. Every function in it matches the original: compiled with Microsoft Visual C++ 6.0
and the game's own flags (`/O2 /GR`), the source produces the same machine code, byte for byte.

The whole DLL comes back the same way. `ninja identical` lays the compiled objects out exactly as the original link
did and writes a `vampire.dll` with the same SHA-1 as the patch 1.2 original:

```
3fe64bc0d9d7eca64976adc668617ca2814e5e4a  build/identical/vampire.dll
3fe64bc0d9d7eca64976adc668617ca2814e5e4a  orig/vampire.dll
```

The matching itself was done with an internal tool (pcdecomp) that is not released, and nothing in this repository
needs it. It compiles one function at a time with the original compiler, compares the result with the game's bytes
and keeps the source only when the two agree. The functions came from three sources: AI agents working through that
tool, hand work, and its automatic passes (machine drafts and copies of twin functions that had already matched).
