---
repo: "bhattumang7/VB6_lsp"
name: "VB6_lsp"
description: "Most complete Visual Basic 6 (VB6) lexer and parser out there in open."
readmeQualityOk: true
url: "https://github.com/bhattumang7/VB6_lsp"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 5
forks: 1
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-12-30T22:18:50Z"
lastCommitAt: "2026-12-22T12:56:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 68
maintainers: ["bhattumang7"]
openGraphImageUrl: "https://opengraph.githubassets.com/a48523141f599a3bef8a4af863536a860478f356eb3fc2b0e0b9790daa3d4cd3/bhattumang7/VB6_lsp"
---

# VB6 Language Server (vb6-lsp)

A Language Server Protocol implementation for Visual Basic 6, written entirely in Rust. Provides IDE features via LSP and VB6 analysis tools via MCP.

## Background

This started as a "scratch your own itch" project — maintaining a large VB6 codebase with no modern tooling is painful, and every existing solution was either incomplete or long abandoned. The parser and analysis engine are built to closely match real VB6 syntax and semantics, not just approximate them.

The most widely-used public VB6 grammar is the ANTLR4 grammar at [antlr/grammars-v4](https://github.com/antlr/grammars-v4/tree/master/vb6). It is a useful reference but has a number of correctness issues — missing `#Const` support, broken statement-separator colon, wrong operator associativity for `^`, accepting VBA7/VB.NET-only syntax like `+=` and inline `For` type declarations, and more. The Rust parser in this project fixes all of them. A full writeup is in [`docs/antlr-grammar-bugs.md`](https://github.com/bhattumang7/VB6_lsp/blob/HEAD/docs/antlr-grammar-bugs.md).
