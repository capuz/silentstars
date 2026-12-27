---
repo: "dynovaio/lark-parser-language-server"
name: "lark-parser-language-server"
description: "Language Server Protocol (LSP) implementation for the Lark parsing library"
readmeQualityOk: true
url: "https://github.com/dynovaio/lark-parser-language-server"
homepage: "https://dynovaio.github.io/lark-parser-language-server/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["dynova", "language-server", "lark", "lark-parser"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-09-29T06:45:50Z"
lastCommitAt: "2026-12-27T13:12:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 79
maintainers: ["zodiacfireworks", "Ic3zy", "chanicpanic"]
openGraphImageUrl: "https://opengraph.githubassets.com/da82c7c2f9ca8345177a1f860fb6392a091ea5bb474835e6c882ceb080108a2c/dynovaio/lark-parser-language-server"
---

# Lark Parser Language Server

**Language Server Protocol (LSP) implementation for Lark grammar files.**

Lark Parser Language Server is a Language Server Protocol (LSP) implementation
for the Lark parsing library. It provides features such as syntax highlighting,
code completion, and error checking for Lark grammar files in compatible code
editors.

## ✨ Features

The language server provides the following LSP features:

* **Diagnostics & LALR(1) Validation**: Syntax error detection, undefined
  symbol validation, dual Earley / LALR(1) conflict analysis (`Shift/Reduce` and
  `Reduce/Reduce`), and multi-file validation backed by open in-memory buffers
* **Static Linter & Improvements**: `DiagnosticTag.Unnecessary` warnings/hints
  (`unused-import`, `unused-template-param`, `unreachable-symbol`),
  `unproductive-recursion`, `redundant-inline-modifier`, `interegular`-powered
  regex shadowing/collision detection, `// lark-lint:` directives, and
  `lark/documentImprovements`
* **Quick Fixes & AST Refactorings**: `textDocument/codeAction` and
  `lark/refactoringEdits` (auto-import, stub creation, unused removal,
  suppress, extract rule/terminal, inline symbol, left-factor, inline…
