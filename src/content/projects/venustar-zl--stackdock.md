---
repo: "Venustar-ZL/StackDock"
name: "StackDock"
description: "Lightweight local service console for full-stack dev — run Node.js, Java (Maven/Gradle/JAR) and Python services in one place. Zero-intrusion, per-service JDK/Python switching, reliable process-tree cleanup. Windows & macOS (Apple Silicon)"
originalDescription: "Lightweight local service console for full-stack dev — run Node.js, Java (Maven/Gradle/JAR) and Python services in one place. Zero-intrusion, per-service JDK/Python switching, reliable process-tree cleanup. Windows & macOS (Apple Silicon)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Venustar-ZL/StackDock"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [54, 41]
topics: ["desktop-app", "developer-tools", "java", "local-development", "nodejs", "process-manager", "python", "react", "rust", "spring-boot"]
stars: 12
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-12-16T05:15:30Z"
lastCommitAt: "2026-12-22T08:53:11Z"
lastReleaseAt: "2026-12-22T06:41:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 43
maintainers: ["Venustar-ZL", "cursoragent", "R-lmmortal"]
openGraphImageUrl: "https://opengraph.githubassets.com/c379ba553f0aceba6f1bf089d33fa93fd8cb524d571635af9d992939cac94528/Venustar-ZL/StackDock"
---

One-stop hosting for <strong>Node.js frontends</strong> · <strong>Java multi-module backends (Maven / Gradle / JAR)</strong> · <strong>Python / Go services</strong><br />
Zero-intrusion configuration · Multi-version JDK / Python / Go switching · Windows x64 and macOS (Apple Silicon / Intel)

---

## Why StackDock?

When running multiple microservices and frontend projects locally at the same time, the Services / Run panels of heavyweight IDEs can take several GB of memory. Command-line scripts, on the other hand, lack clear log filtering, multi-version JDK isolation, and reliable process-tree cleanup (on Windows, orphaned `java.exe` / `node.exe` / `python.exe` processes often remain).

**StackDock** is built on **Rust + Tauri v2 + React 19 + SQLite WAL** and focuses on doing one thing well: local service running, logs, and monitoring. It does not start an LSP or build code indexes. It only hosts processes:
