---
repo: "JuneLeGency/dexfinder"
name: "dexfinder"
description: "Cross-platform APK/DEX method finder with call chain tracing, ProGuard deobfuscation, and hidden API detection"
readmeQualityOk: true
url: "https://github.com/JuneLeGency/dexfinder"
language: "Go"
languages: ["Go"]
languagePcts: [90]
stars: 113
forks: 12
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-28T09:27:26Z"
lastCommitAt: "2026-12-20T14:56:14Z"
lastReleaseAt: "2026-12-20T14:54:11Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 10
maintainers: ["JuneLeGency"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cd4f3ded533a6a30290c12cd7940b39b14e0d6ae9a0763b8d01aa2b1db43ef1/JuneLeGency/dexfinder"
---

# dexfinder

[打开 APK 离线分析工作台](https://dexfinder.letvr.com/) · [Rust CLI、性能实测与部署说明](https://github.com/JuneLeGency/dexfinder/blob/HEAD/docs/rust-web.md)

Use the [browser analyzer](https://dexfinder.letvr.com/) to search APK/DEX references and trace callers locally with Rust and WebAssembly. Once the offline indicator is ready, the app works without a connection. The original Go CLI and its release commands are unchanged.

[English](#english) | [中文](#中文) | [Website](https://junelegency.github.io/dexfinder/)

---

> **Website**: [junelegency.github.io/dexfinder](https://junelegency.github.io/dexfinder/)

Cross-platform APK/DEX method & field reference finder with call chain tracing, ProGuard/R8 deobfuscation, and Android hidden API detection.

Inspired by Android's [veridex](https://android.googlesource.com/platform/art/+/refs/heads/master/tools/veridex/) tool, reimplemented in Go with enhanced capabilities: faster reflection detection, call chain tracing (veridex only shows one level), and flexible output formats.
