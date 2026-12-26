---
repo: "anshumali19/GlowLang-core"
name: "GlowLang-core"
description: "A programming language with readable syntax, a JIT compiler and a built-in standard library."
readmeQualityOk: true
url: "https://github.com/anshumali19/GlowLang-core"
language: "C"
languages: ["C"]
languagePcts: [77]
topics: ["c", "compiler", "developer-tools", "glowlang", "interpreter", "language-design", "programming-language", "runtime", "systems-language", "systems-programming"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-25T01:09:22Z"
lastCommitAt: "2026-12-26T20:35:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["anshumali19"]
openGraphImageUrl: "https://opengraph.githubassets.com/328aa2dd9a67e1a6f6fdfaa09d70a3dcf39e690972df706e6a41ceb16179eb7e/anshumali19/GlowLang-core"
discussionCount: 2
---

---

**GlowLang** is a general-purpose programming language with a syntax close to Python and English
(`show`, `when` / `otherwise`, `every`, `blueprint`), written in C. Programs run on a register
bytecode virtual machine with JIT compilers for x86-64 and ARM64 and a generational garbage
collector, and on the benchmarks below they finish 1.6× to 12.8× faster than CPython and, where
both were measured, use less CPU energy than CPython.
It ships with what scripts, tools and web services need: an HTTP server and client, PostgreSQL and
SQLite, WebSockets, JSON, TOML, YAML, JWT / OAuth logins, single-file packaging (`glowlang package`)
and its own package manager, `gdu`.
