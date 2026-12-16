---
repo: "craton-co/CratonVM"
name: "CratonVM"
description: "Java Virtual Machine with native GPU offload"
readmeQualityOk: true
url: "https://github.com/craton-co/CratonVM"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-09-20T23:34:23Z"
lastCommitAt: "2026-12-16T16:24:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 14
maintainers: ["victor-craton"]
openGraphImageUrl: "https://opengraph.githubassets.com/8093bb54aaf24b0656becec2b656690b99fa6f5dfc7ca8e2e52f801a0ee28ccb/craton-co/CratonVM"
---

# CratonVM

A Java Virtual Machine written in Rust, with a custom x86-64 JIT and an
opt-in automatic GPU fast path for a documented subset of Java kernels.

CratonVM is built from the ground up to execute authentic OpenJDK class libraries
directly, treating real JDK bytecode as authoritative. It boots directly against a host JDK
(`JAVA_HOME`, `CRATONVM_JAVA_HOME`, or `java` on `PATH`), and features an engineered
compatible optimization layer (`--compatible`) with native standard library
implementations for ultra-fast startup and standalone execution.
