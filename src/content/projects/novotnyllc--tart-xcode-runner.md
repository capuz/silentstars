---
repo: "novotnyllc/tart-xcode-runner"
name: "tart-xcode-runner"
description: "Run isolated Xcode builds and XCUITests in reusable, resettable Tart macOS VMs."
readmeQualityOk: true
url: "https://github.com/novotnyllc/tart-xcode-runner"
language: "Shell"
languages: ["Shell"]
languagePcts: [93]
stars: 35
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-29T06:13:24Z"
lastCommitAt: "2026-12-16T01:00:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 17
maintainers: ["clairernovotny", "mvanhorn"]
openGraphImageUrl: "https://opengraph.githubassets.com/589460ee4398bc1cf6b714e1fa265a2dac8666139099d6448bd6f9d14fbc32d6/novotnyllc/tart-xcode-runner"
---

# Tart Xcode Runner

**Your agent runs the UI tests. Your screen stays yours.**

A Codex and Claude Code plugin that runs commands, Xcode builds, and XCUITests
in disposable [Tart](https://tart.run) macOS VMs instead of on your Mac —
every run a pristine clone, nothing touching your host toolchain, caches, or
keychain.

## Why

UI tests seize your machine. Run XCUITests on the host and the simulator (or
worse, a macOS UI test) grabs your display, keyboard, and focus while you're
trying to work. Agents make this worse: an AI coding assistant that "just runs
the tests" takes over your screen mid-task.

This plugin gives your agent a VM instead. Once installed, asking Claude or
Codex to run tests routes UI and simulator work into an isolated VM
automatically — no prompting, no host takeover. Builds run there too when you
want a clean room: the default credential-free path does not touch your host
toolchain, caches, or keychain, and every run starts from the same pristine
image.
