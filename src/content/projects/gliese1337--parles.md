---
repo: "gliese1337/Parles"
name: "Parles"
description: "Concatenative programming language"
readmeQualityOk: true
url: "https://github.com/gliese1337/Parles"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2014-03-09T21:28:34Z"
lastCommitAt: "2026-12-15T22:31:00Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 80
undervaluedScore: 39
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/93c462ac604f74fa8f5a9b1502e51895337461f81372297c09387bffbabd6e56/gliese1337/Parles"
---

Parles - A Paren-less Lisp (Sort Of)
=====

Parles is a concatenative programming language, like Factor, Joy, or FORTH. It is a common complaint among non-Lisp lovers that Lisps just have to darn many parentheses. It turns out, however, that if you're willing to introduce a minimal level of static typing into your Lisp (and disallow variadic functions), bracketing information can be fully recovered by the type system without needing to actually type any parentheses.

The current experimental implementation is done entirely in Python, running on a custom virtual machine, but the ultimate goal is to integrate with LLVM. The operational semantics were designed in Racket.
