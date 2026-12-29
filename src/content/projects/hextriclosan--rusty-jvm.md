---
repo: "hextriclosan/rusty-jvm"
name: "rusty-jvm"
description: "A comprehensive, from-scratch Java Virtual Machine built in Rust, featuring a modular architecture, full bytecode support, and JNI integration"
readmeQualityOk: true
url: "https://github.com/hextriclosan/rusty-jvm"
language: "Rust"
languages: ["Rust", "Java"]
languagePcts: [71, 28]
topics: ["java", "jvm", "jvm-bytecode", "classfile-parser", "jimage", "jni"]
stars: 127
forks: 13
openIssues: 4
closedIssues: 39
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2024-08-24T19:59:54Z"
lastCommitAt: "2026-12-29T22:53:26Z"
lastReleaseAt: "2025-09-27T15:17:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 44
maintainers: ["hextriclosan", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/eba97121708abf9a7f9ef4e233fa3b45a4a22505e641db08c5c4a80d9f61b7f6/hextriclosan/rusty-jvm"
---

# rusty-jvm

## Introduction

This project is a Java Virtual Machine (JVM) implemented in Rust, built to run Java programs independently of existing JVMs.
Everything related to Java is implemented from scratch.
The current version executes Java bytecode in interpreted mode. A Just-In-Time (JIT) compiler is in work: `-Xjit` turns on what there is of it.
Objects that are no longer reachable are reclaimed by a mark and sweep garbage collector.

## Implemented Key Features

- 100% of actual opcodes ([JVMS §6][jvms-6])
- Lambda Expressions ([JLS §15.27][jls-15.27])
- Static initialization ([JVMS §5.5][jvms-5.5], [implementation details](https://github.com/hextriclosan/rusty-jvm/blob/HEAD/docs/class_static_initialization.md))
- Polymorphic models ([JLS §8.4.8][jls-8.4.8])
- Single- and multi-dimensional arrays ([JLS §10][jls-10])
- Exceptions ([JLS §11][jls-11])
- Record Classes ([JVMS §8.10][jls-8.10])
- Type casting ([JLS §5.5][jls-5.5])
- Program arguments ([JLS §12.1.4][jls-12.1.4])
- Assertions ([JLS §14.10][jls-14.10])
- [Multithreading][java.lang.thread-api]
- Garbage collection, with the heap sizes `-Xms` and `-Xmx` set, weak, soft and phantom references and finalization…
