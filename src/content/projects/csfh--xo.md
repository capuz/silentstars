---
repo: "csfh/xo"
name: "xo"
description: "A small programming language with inferred types and native code through LLVM. The compiler is written in C23."
readmeQualityOk: true
url: "https://github.com/csfh/xo"
homepage: "https://xo.run/"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["aot", "compiler", "jit", "language", "llvm", "programming-language"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-06-16T11:56:17Z"
lastCommitAt: "2026-12-29T00:11:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["csfh"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ed3ca304b7b48582c7730cb09f1b898e21425be0cfafe08adbdcde187b77e3b/csfh/xo"
---

# xo

xo is a small programming language with a compiler written in C23 that uses
LLVM as its backend. The grammar has significant newlines and statements that
start with a sigil: `$`, `#`, and `~` bindings/assignments, `?` conditionals,
`*` loops, `|` matches, `&` effect blocks, and `+` / `-` to spawn and join
tasks. The full grammar is in [`NORTHSTAR.md`](https://github.com/csfh/xo/blob/HEAD/NORTHSTAR.md#grammar).

The compiler is written in clean-room C23 with arena allocation and LLVM-C as
the backend. The base library, lexer, parser, checker (`xo check`: name
resolution and per-specialization type inference into side tables keyed by AST
node id), typed CFG IR (`xo ir`), and LLVM code generator/ORC LLJIT runner
(`xo run`, `xo llvm`, `xo build`) are in place.
