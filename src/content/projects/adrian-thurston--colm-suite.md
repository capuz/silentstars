---
repo: "adrian-thurston/colm-suite"
name: "colm-suite"
description: "Colm Programming Language and Ragel State Machine Compiler"
readmeQualityOk: true
url: "https://github.com/adrian-thurston/colm-suite"
language: "C++"
languages: ["C++", "Ragel"]
languagePcts: [62, 22]
topics: ["ragel", "colm"]
stars: 242
forks: 46
openIssues: 203
closedIssues: 300
watchers: 9
contributors: 32
recentReleases: 0
createdAt: "2019-09-02T14:50:06Z"
lastCommitAt: "2026-11-30T18:52:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 38
maintainers: ["adrian-thurston"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9ea69aca64edef005142b20bfab16467bc22f7595444eaf1ddbb7d861faf7bd/adrian-thurston/colm-suite"
discussionCount: 5
---

# Colm Suite

The Colm Suite is a unified distribution of two closely related language tools:

- **Colm** (COmputer Language Machinery): A programming language designed for the analysis and transformation of computer languages. Influenced primarily by [TXL](https://www.txl.ca/).

- **Ragel**: A state machine compiler that generates executable finite state machines from regular expressions and state machine specifications.

The two projects share components and have a build dependency, so a unified
repository simplifies development and building. The significant links are:

- The **colm compiler and runtime** (`src/colm/`) -- one sub-package of the suite, alongside the others below.
- The **FSM library** (`src/libfsm/`) -- finite state machine construction and manipulation, used by both Colm and Ragel.
- The **code generation intermediate language** (`src/cgil/`) -- written in Colm, used by both projects for target language code generation.
- Ragel's **frontend is written in Colm** (`src/ragel/*.lm`), so Colm must build first to bootstrap Ragel.
