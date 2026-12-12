---
repo: "johnsoncodehk/monogram"
name: "monogram"
description: "Define syntax once, generate lexer, parser, TextMate, tree-sitter"
readmeQualityOk: true
url: "https://github.com/johnsoncodehk/monogram"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 210
forks: 7
openIssues: 0
closedIssues: 26
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2026-05-27T06:02:26Z"
lastCommitAt: "2026-12-12T18:50:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 29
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
is the TypeScript / JavaScript family: there the Rust target is near a leading hand-written
parser, oxc, which builds an AST where Monogram builds a CST ([Speed](#speed)). The other
targets and languages have not been compared with a hand-written parser yet.

A hand-written highlighter guesses at structure with regexes: in `typeof x < y` it must guess
whether `<` opens a type-argument list or compares. A parser does not guess. Monogram runs the
grammar as a parser first, measures it against the language's own parser, and only then
derives the highlighters from the same definition.
