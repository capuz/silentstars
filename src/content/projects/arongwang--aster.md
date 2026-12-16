---
repo: "ArongWang/Aster"
name: "Aster"
description: "Asrer"
readmeQualityOk: true
url: "https://github.com/ArongWang/Aster"
homepage: "https://aster.ccswitch.top"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 7
createdAt: "2026-12-08T06:15:21Z"
lastCommitAt: "2026-12-16T01:02:21Z"
lastReleaseAt: "2026-12-15T03:34:38Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 73
undervaluedScore: 49
maintainers: ["ArongWang", "ashish200729", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/19bc4f983369b5dc68c61e31b0769518fb452546452065ba56aa012d6e72130f/ArongWang/Aster"
discussionCount: 0
---

[Join the Aster Editor QQ group](https://qm.qq.com/q/M5XjA2QukO)

**English** · [简体中文](https://github.com/ArongWang/Aster/blob/HEAD/README.zh-CN.md)

# Aster Editor

**An open-source, local-first AI code editor. Your machine, your keys, your code.**

[Download](#download) · [Features](#features) · [Models](#models--providers) · [Build from source](#build-from-source) · [Docs](#documentation) · [QQ Group](https://qm.qq.com/q/M5XjA2QukO) · [Contact](mailto:3312428832@qq.com)

Aster Editor is an open-source AI code editor built on [VS Code](https://github.com/microsoft/vscode) (base 1.150.0) by way of [Void Editor](https://github.com/voideditor/void). Agents read your codebase, call tools through visible and approvable steps, and stream every edit as a reviewable change — while your messages travel from your machine directly to the provider you picked.

There is no Aster account, no hosted backend, and no proxy in the path. Provider keys, chat history, and indexes stay on your disk.

This repository holds the full desktop app: the Electron main process, the `orbit` workbench contribution where Aster's logic lives, the React chat UI, and the packaging/release pipeline.
