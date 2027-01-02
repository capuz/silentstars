---
repo: "AndrewChien/Sharpest"
name: "Sharpest"
description: "A programming language that is compatible with C# syntax but matches Rust's performance. Currently incomplete and under iteration."
originalDescription: "一门兼容 C# 语法但性能对齐 Rust 的编程语言。目前未完成，正在迭代中。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AndrewChien/Sharpest"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [58, 30]
stars: 31
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T04:59:44Z"
lastCommitAt: "2027-01-02T10:40:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["AndrewChien"]
openGraphImageUrl: "https://opengraph.githubassets.com/2eb4d261185bc0ba84cd60ac7ca7083a88a09e557ff3d08eafbe712b9d1daf8c/AndrewChien/Sharpest"
---

# Sharpest

**A native programming language for .NET developers, pursuing Rust-level runtime performance and memory footprint with C# syntax.**

Sharpest uses `.sp` source files, manages resources through static ownership, borrowing, and deterministic release, and uses LLVM to generate native machine code. It is a standalone language that reuses C#'s surface syntax as much as possible. When migrating existing code, you still need to handle differences in ownership, types, and standard library semantics.

[Quick Start](#快速开始) · [User Guide](https://github.com/AndrewChien/Sharpest/blob/HEAD/docs/使用指南.md) · [Design Plan](https://github.com/AndrewChien/Sharpest/blob/HEAD/Sharpest-完整设计方案.md) · [Docs](https://github.com/AndrewChien/Sharpest/blob/HEAD/docs/README.md) · [Implementation Progress](https://github.com/AndrewChien/Sharpest/blob/HEAD/docs/进度.md)

## Why C# ?

C# is an elegant, human-logical, easy-to-understand **language for people**. Rust is a language whose end results align with general pursuit goals. Sharpest is a **product for human interaction that combines high performance and safety**.
