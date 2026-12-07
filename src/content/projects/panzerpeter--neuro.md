---
repo: "PanzerPeter/Neuro"
name: "Neuro"
description: "An AOT compiled programming language using LLVM"
readmeQualityOk: true
url: "https://github.com/PanzerPeter/Neuro"
homepage: "https://neuro-lang.netlify.app/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["machine-learning", "rust", "inkwell", "llvm", "mlir", "compiler", "compiler-design", "autodiff", "code-generation", "compiler-construction"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2025-11-21T12:42:06Z"
lastCommitAt: "2026-12-07T14:00:15Z"
lastReleaseAt: "2026-11-15T17:24:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 90
maintainers: ["PanzerPeter"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1101268928/d208063f-e88e-40c2-82c1-cd8d551b9f26"
discussionCount: 0
---

# Neuro Programming Language

> An AOT-compiled language for high-performance AI development.

**Status: alpha.** Breaking changes are expected. Per-phase status lives in one place, the
[Quick Roadmap](#quick-roadmap).

---

## What Neuro is

Neuro is a programming language for building AI. You write your program in a text file, and
Neuro's compiler, `neuroc`, turns it into a standalone program that runs directly on your computer,
the way a program written in C or Rust does. You can hand that program to someone else, and they
can run it without installing Python.

The building blocks of AI code are part of the language, so you don't need add-on libraries to get
them. A tensor, the grid of numbers a model does its maths on and stores what it has learned in, is
a built-in type. Training a model means working out how each of those numbers should change so the
model makes fewer mistakes. Put `@grad` on a function and the compiler writes that calculation for
you. Put `@gpu` on a function and, on Linux, it runs on an NVIDIA or AMD graphics card.
