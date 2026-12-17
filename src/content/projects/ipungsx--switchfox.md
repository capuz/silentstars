---
repo: "ipungsx/SwitchFox"
name: "SwitchFox"
description: "SwitchFox — Native ARM64 Gecko / SpiderMonkey / WebRender web browser for Nintendo Switch (LKL + gx)"
readmeQualityOk: true
url: "https://github.com/ipungsx/SwitchFox"
language: "C"
languages: ["C"]
languagePcts: [88]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-26T16:17:44Z"
lastCommitAt: "2026-12-17T10:23:45Z"
lastReleaseAt: "2026-11-27T11:35:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 50
maintainers: ["ipungsx"]
openGraphImageUrl: "https://opengraph.githubassets.com/21961f9c9d02f7e9d160beafae387b0a0bb66a1c6ae6d66c80d09d604a1a6fc3/ipungsx/SwitchFox"
---

# SwitchFox

Buy me a coffee, and support my next project, Thanks

https://ko-fi.com/ipungsx https://saweria.co/ipungsx

A native **Gecko / SpiderMonkey / WebRender** web browser for the Nintendo Switch (Homebrew `.nro`), running ARM64 Firefox ESR directly on Horizon OS.

## Overview

SwitchFox does **not** use the Nintendo Switch's built-in WebKit applet. Instead, it embeds a Linux kernel as a library (**LKL**) inside the `.nro` and executes an unmodified **Debian ARM64 Firefox ESR** binary natively (ARM64-on-ARM64) through the `gx` ELF loader and Wayland compositor, bridged directly to Switch graphics, audio, touch, and controller input.
