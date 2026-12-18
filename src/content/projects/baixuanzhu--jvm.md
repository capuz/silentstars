---
repo: "BaixuanZhu/JVM"
name: "JVM"
description: "Windows JDK version manager: multi-distribution installation and switching in seconds, no administrator privileges required · JDK version manager for Windows (Temurin/Corretto/Zulu/GraalVM)"
originalDescription: "Windows JDK 版本管理器：多发行版安装与秒级切换，免管理员权限 · JDK version manager for Windows (Temurin/Corretto/Zulu/GraalVM)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/BaixuanZhu/JVM"
homepage: "https://baixuanzhu.github.io/JVM/"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [68, 28]
topics: ["golang", "java", "version-manager", "cli", "jdk", "openjdk", "temurin", "windows", "corretto", "developer-tools"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-06T02:09:45Z"
lastCommitAt: "2026-12-18T09:56:38Z"
lastReleaseAt: "2026-08-07T14:43:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 53
maintainers: ["BaixuanZhu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac57e2d9170d4a55528299c812d683d0c252222fe2002bfa61ebf795ab007267/BaixuanZhu/JVM"
---

# jvm — JDK version manager for Windows

[English](https://github.com/BaixuanZhu/JVM/blob/HEAD/README.en.md) | Simplified Chinese

jvm lets you install and manage multiple JDKs on Windows. Switching versions does not require administrator privileges. Supported distributions: Temurin, Corretto, Microsoft, Zulu, Liberica, GraalVM, Dragonwell, Kona, Semeru.

Version metadata for each distribution comes from the [foojay Disco API](https://github.com/foojayio/discoapi). Thanks to foojay.

## Comparison with other approaches

| Approach | Description |
|---|---|
| Manually changing `JAVA_HOME` | You have to reopen the terminal and IDE on every switch |
| sdkman | Only usable in bash; JDKs installed in WSL cannot be used by IDEs on Windows |
| jabba | No longer maintained |
| Chocolatey / Scoop | Can install multiple versions, but switching is manual |
| `setx` to change `PATH` | Any part of `PATH` beyond 1024 characters gets truncated |
| jvm | Switching only requires changing one junction. Takes effect immediately in the current terminal and automatically in new terminals. No administrator privileges needed |
