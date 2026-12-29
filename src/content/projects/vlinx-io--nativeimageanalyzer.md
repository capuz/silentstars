---
repo: "vlinx-io/NativeImageAnalyzer"
name: "NativeImageAnalyzer"
description: "GraalVM NativeImage Decompilation/Reverse Tool"
readmeQualityOk: true
url: "https://github.com/vlinx-io/NativeImageAnalyzer"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [93]
stars: 30
forks: 2
openIssues: 5
closedIssues: 2
watchers: 8
contributors: 1
recentReleases: 1
createdAt: "2023-02-22T08:07:47Z"
lastCommitAt: "2026-12-29T13:42:04Z"
lastReleaseAt: "2026-12-29T13:20:19Z"
status: "thriving"
tags: []
healthScore: 76
undervaluedScore: 26
maintainers: ["vlinx-io"]
openGraphImageUrl: "https://opengraph.githubassets.com/89d6bbc681d2672a710aba95ce6a488f5d2c17aae5d0b70121fbff9084e9b567/vlinx-io/NativeImageAnalyzer"
---

# NativeImageAnalyzer

**NativeImageAnalyzer** is a decompiler and project reconstruction tool for **GraalVM Native Image** binaries. It analyzes ahead-of-time compiled SubstrateVM executables and restores structured, compilable Java source code—and, for Spring Boot applications, ready-to-build Maven projects that run directly on a standard JVM in Spring AOT mode.

The analyzer is designed around two core principles:

- **Evidence-driven**: Every recovered class, signature, field layout, reflection binding, and dependency coordinate is proved from binary metadata (`ImageCodeInfo`, `.svm_heap`, `DynamicHub`s, machine code) and verified against JDK/JAR bytecode.
- **Fail-closed**: Unmodeled patterns fall back cleanly with explicit diagnostics instead of guessing or fabricating business logic.

---
