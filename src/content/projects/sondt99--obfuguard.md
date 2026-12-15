---
repo: "sondt99/ObfuGuard"
name: "ObfuGuard"
description: "Post-link obfuscator for x64 binaries, PE and ELF, on either host. Junk relocation and control-flow flattening, both gated on the target's own unwind data: nothing moves until UNWIND_INFO or the FDE is classified, and .pdata or .eh_frame is rebuilt for every body that does."
readmeQualityOk: true
url: "https://github.com/sondt99/ObfuGuard"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["binary-obfuscation", "reverse-engineering", "tools", "capstone", "keystone", "lief", "asmjit", "zydis", "control-flow-flattening", "exception-handling"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 31
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-03-05T05:19:04Z"
lastCommitAt: "2026-12-15T09:52:53Z"
lastReleaseAt: "2026-08-10T16:31:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 73
maintainers: ["sondt99"]
openGraphImageUrl: "https://opengraph.githubassets.com/00aaa58938033af3d618c8c0887c05f5a8416528bf8294b2cac3a05cabea6100/sondt99/ObfuGuard"
---

# ObfuGuard

**Binary obfuscation tool** for research and software protection: Windows PE (x86-64) and 64-bit ELF (x86-64 and aarch64).

ObfuGuard transforms compiled **64-bit** binaries at the machine-code level — Windows PE32+ on x86-64, and ELF64 on x86-64 and aarch64, executables and shared libraries alike. It increases reverse-engineering cost while aiming to preserve program behavior.

What separates it from a plain code mover is that it refuses to produce a binary it cannot keep **exception-safe**. Relocating compiled code silently invalidates the x64 unwind data that `.pdata` describes; ObfuGuard classifies every function's `UNWIND_INFO` first, skips what cannot be honoured at a new address, and rebuilds the exception directory so each relocated body keeps its own `RUNTIME_FUNCTION`.

A matching **PDB** is preferred — it supplies function names, which the blacklist matches on. Without one, function boundaries are read from the exception directory instead, so a binary that ships no PDB can still be processed.
