---
repo: "AndrewChien/Sharpest"
name: "Sharpest"
description: "A programming language compatible with C# syntax but with performance aligned to Rust. Currently unfinished and still being iterated on."
originalDescription: "一门兼容 C# 语法但性能对齐 Rust 的编程语言。目前未完成，正在迭代中。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AndrewChien/Sharpest"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [44, 38]
stars: 30
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T04:59:44Z"
lastCommitAt: "2026-12-29T05:01:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["AndrewChien"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e41e851f583c86339a32ea32f10585fac550190309cb2a9a17bdb6188c22d70/AndrewChien/Sharpest"
---

# Sharpest

**A native programming language for .NET developers, pursuing Rust-level runtime performance and memory footprint with C# syntax.**

Sharpest uses `.sp` source files, manages resources through static ownership, borrowing, and deterministic release, and uses LLVM to generate native machine code. It is an independent language that tries to reuse C#'s surface syntax as much as possible. When migrating existing code, you still need to handle differences in ownership, types, and standard library semantics.

[Quick Start](#快速开始) · [User Guide](https://github.com/AndrewChien/Sharpest/blob/HEAD/docs/使用指南.md) · [Design Plan](https://github.com/AndrewChien/Sharpest/blob/HEAD/Sharpest-完整设计方案.md) · [Documentation](https://github.com/AndrewChien/Sharpest/blob/HEAD/docs/README.md) · [Implementation Progress](https://github.com/AndrewChien/Sharpest/blob/HEAD/docs/进度.md)

## Why C#?

C# is an elegant, human-logical, easy-to-understand **language for people**. Rust is a language whose end product meets general goals. Sharpest is a **combined product oriented toward human interaction that also delivers high performance and safety**.
