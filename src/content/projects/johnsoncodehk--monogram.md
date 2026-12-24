---
repo: "johnsoncodehk/monogram"
name: "monogram"
description: "Define syntax once, generate lexer, parser, TextMate, tree-sitter"
readmeQualityOk: true
url: "https://github.com/johnsoncodehk/monogram"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 210
forks: 7
openIssues: 0
closedIssues: 26
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2026-05-27T06:02:26Z"
lastCommitAt: "2026-12-24T12:24:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 30
maintainers: ["johnsoncodehk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/07e769f0a860a207d787fc558e80bc125a907773a9b5cb8049b1152a0d204c44/johnsoncodehk/monogram"
---

# Monogram

Monogram takes one grammar file, written in TypeScript with a small combinator API, and
derives from it a parser that is checked against the language's reference parser, the
syntax highlighters (TextMate, tree-sitter, Monarch), and self-contained parsers in
TypeScript, Go and Rust.

> *mono + grammar: one grammar definition, many derived artifacts.*

The aim: write one grammar, get a proven parser in each target language in the same class as
the best hand-written parser for that language, plus highlighters. What is demonstrated today
is the TypeScript / JavaScript family: there the Rust target takes less time than oxc, a leading
hand-written parser, on every TypeScript file timed so far: 21% to 45% less when it builds a CST, and 12% to
43% less when it builds an AST as oxc does. On React code (TSX) it takes 19% to 33% less with the CST and
8% to 23% less with the AST; on test code that is nearly all JSX elements the AST takes between 10% less and
5% more. That is parsing alone: when both also report JavaScript's early errors, most of the lead is gone, and
on ordinary files with kept buffers it takes between 6% less time than oxc and the same ([Speed](#speed)).
