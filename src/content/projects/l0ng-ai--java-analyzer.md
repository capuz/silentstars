---
repo: "l0ng-ai/java-analyzer"
name: "java-analyzer"
description: "A Java language server written in Rust. No JVM inside."
readmeQualityOk: true
url: "https://github.com/l0ng-ai/java-analyzer"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 98
forks: 43
openIssues: 16
closedIssues: 431
watchers: 0
contributors: 34
recentReleases: 10
createdAt: "2026-11-19T07:03:02Z"
lastCommitAt: "2026-12-27T12:42:44Z"
lastReleaseAt: "2026-12-01T03:41:50Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 41
maintainers: ["akbar1214", "audichuang", "l0ng-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/29ec508fb1d6ece817624f471ddfc3f8c31df530ba0677fabb00c6171943c04b/l0ng-ai/java-analyzer"
---

# java-analyzer

**A Java language server written in Rust. No JVM inside.**

java-analyzer reimplements the front half of a Java compiler (parser, name resolution, type
inference and flow analysis) as an incremental Rust program, and builds an IDE on top of it.
Language analysis reads JDK and dependency files as data. Project import can invoke Maven or
Gradle to resolve dependencies.

## Highlights

- **Incremental analysis.** The recorded JDK benchmark measured completion at 1.2 ms p95.
  A method-body edit can reuse analysis for unchanged bodies.
- **Conservative diagnostics.** The recorded JDK run reported zero errors across 5.15 million
  lines. The differential baseline detects 97% of the supported errors reported by javac.
  See [Measurements](https://github.com/l0ng-ai/java-analyzer/blob/HEAD/docs/measurements.md).
- **Java 8 through 25,** including records, sealed types, pattern matching, module declarations,
  compact source files and current preview features, with the language level set per module.
- **Maven and Gradle** projects import directly from `pom.xml` and the Gradle model, with test roots,
  library scopes and multi-module reactors.
