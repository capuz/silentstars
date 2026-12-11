---
repo: "kern0x1b/intellij-code-formatter"
name: "intellij-code-formatter"
description: "A standalone code formatter that leverages IntelliJ IDEA's powerful formatting engine without requiring a full IDE installation"
readmeQualityOk: true
url: "https://github.com/kern0x1b/intellij-code-formatter"
language: "Java"
languages: ["Java"]
languagePcts: [90]
topics: ["code-formatter", "intellij", "java", "kotlin", "vscode-extension"]
stars: 7
forks: 2
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2025-12-24T18:36:38Z"
lastCommitAt: "2026-12-11T19:57:39Z"
lastReleaseAt: "2026-12-07T10:18:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 60
maintainers: ["kern0x1b"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f5fe77c2e0684824c0bcf15e2ba2ac683d42f6fb15862fe501d9e593e98d3b8/kern0x1b/intellij-code-formatter"
---

# idea-format

The IntelliJ IDEA code formatter without the IDE. The same engine, the same `.editorconfig` (`ij_*` keys) and
code style, so the output is what IntelliJ itself writes. It formats **Java, XML, HTML, JSON, YAML and
`.properties`**, can format just the lines you changed, and starts as a command, a VS Code extension or an AI agent hook.

```console
$ git diff --relative -U0 | idea-format --check --diff
src/main/java/Order.java:42: formatting differs
$ git diff --relative -U0 | idea-format --diff        # fix exactly those lines
```
