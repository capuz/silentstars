---
repo: "brianmayclone/anyos"
name: "anyos"
description: "An experimental x86-64 desktop OS built in Rust and assembly. Explore a custom kernel and compositor, run selected Linux and Windows apps, and control native windows with local AI and MCP."
readmeQualityOk: true
url: "https://github.com/brianmayclone/anyos"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["operating-system", "operating-systems", "assembler", "rust", "x64", "desktop-environment", "kernel", "linux-compatibility", "local-ai", "model-context-protocol"]
stars: 8
forks: 0
openIssues: 96
closedIssues: 418
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-02-08T08:10:42Z"
lastCommitAt: "2026-12-18T15:05:26Z"
lastReleaseAt: "2026-12-16T20:41:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 66
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/423af5a953d2fc298bd6339daace8e2da7352baa4a70b14bfd74a44adb3217c5/brianmayclone/anyos"
---

## anyOS - your choice - your freedom!

[Download anyOS](https://github.com/brianmayclone/anyos/releases/latest) · [Take the tour](#one-desktop-three-app-formats) · [Performance](#performance) · [Check compatibility](#app-compatibility) · [Documentation](https://github.com/brianmayclone/anyos/blob/HEAD/docs/README.md)

**anyOS is an independent, open-source desktop operating system for x86-64.**
It has its own kernel, drivers, window compositor and apps, built in Rust and assembly.
Open a Linux project in Blender, edit code in a native app and run Windows software
alongside them. When you need a complete guest OS, create a virtual machine in AVM.

This tour shows the development build in virtual machines. Features can arrive on
`main` before the next release. For a first look, [start in a disposable VM](#try-anyos).

## One desktop, three app formats

Native apps and compatible Linux and Windows programs share the anyOS kernel.
LXE and WXE translate system calls and provide the libraries and services these
apps expect. AVM can boot a separate guest kernel from an ISO image.
