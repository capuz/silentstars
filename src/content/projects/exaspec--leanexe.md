---
repo: "exaspec/leanexe"
name: "leanexe"
description: "Verified executable artifacts compiled from a subset of Lean"
readmeQualityOk: true
url: "https://github.com/exaspec/leanexe"
language: "Lean"
languages: ["Lean"]
languagePcts: [93]
stars: 28
forks: 3
openIssues: 1
closedIssues: 38
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-11T23:57:24Z"
lastCommitAt: "2026-12-08T13:46:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 45
maintainers: ["jsmorph"]
openGraphImageUrl: "https://opengraph.githubassets.com/c280d216e7e116a1493ba701fd470700d495e1fcb58ab9fe35de7b7419c7b0c4/exaspec/leanexe"
---

# LeanExe

LeanExe compiles programs written in a first-order subset of Lean and proves that the compiled code computes the Lean definition.  Lean's kernel checks the proof for each program.  The compiled code runs on AArch64 and x86-64 processors, on an Arm Cortex-M7 microcontroller, on GPUs, and in WebAssembly engines.  The verified compiler produces a WebAssembly module, which serves as the intermediate representation: the C and machine-code translations start from that module, and WebAssembly engines run the module itself.  GPU kernels in WGSL and PTX come from a separate kernel language.
