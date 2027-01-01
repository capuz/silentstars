---
repo: "ehwan/RustyLR"
name: "RustyLR"
description: "An LR parser generator for Rust with Lean-verifiable parse tables, lazy backtracking, typed semantic actions, and rich diagnostics for grammar conflicts and ambiguity."
readmeQualityOk: true
url: "https://github.com/ehwan/RustyLR"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["code-generation", "compiler", "lr1-parser", "parser", "parser-generator", "yacc", "lalr1", "compiler-compiler", "lalr-parser", "rust"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 1
recentReleases: 2
createdAt: "2024-07-13T03:30:16Z"
lastCommitAt: "2027-01-01T11:42:43Z"
lastReleaseAt: "2026-12-15T03:14:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 62
maintainers: ["ehwan"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d46c4d1fdb0c57cd9621e5373e2499e53743550775efe39f1ebf69427fc9b92/ehwan/RustyLR"
fundingLinks: ["GITHUB:https://github.com/ehwan"]
---

# RustyLR

**RustyLR is an LR parser generator for Rust.** Write a grammar with typed Rust actions. When input has several valid interpretations, take the first, explore them all or combine them in the grammar.

[Get started](#your-first-parser) · [Playground](#playground) · [Grammar reference](https://github.com/ehwan/RustyLR/blob/HEAD/SYNTAX.md) · [Runtime](https://github.com/ehwan/RustyLR/blob/HEAD/RUNTIME.md) · [CLI](https://github.com/ehwan/RustyLR/blob/HEAD/rusty_lr_executable/README.md) · [Verification](#verification-with-lean) · [Benchmarks](#parsing-benchmarks) · [`no_std`](https://github.com/ehwan/RustyLR/blob/HEAD/RUNTIME.md#no_std-support) · [Examples](#examples)

## Expressive grammar syntax

Parse `add(x,y);` into `("add", ["x", "y"])` directly from characters. The [`$sep` pattern](https://github.com/ehwan/RustyLR/blob/HEAD/SYNTAX.md#repetition-and-lists) collects arguments into a vector and handles empty calls like `ping();` too.

```rust
%%
%tokentype char;
%start Call;

Call(_) : name=Word '(' args=$sep(Word, ',') ')' ';' { (name, args) };
Word(String) : letters=['a'-'z']+ { letters.into_iter().collect() };
```
