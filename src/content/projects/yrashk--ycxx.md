---
repo: "yrashk/ycxx"
name: "ycxx"
description: "An independent, resident C++26 compiler"
readmeQualityOk: true
url: "https://github.com/yrashk/ycxx"
language: "C++"
languages: ["C++"]
languagePcts: [81]
stars: 5
forks: 1
openIssues: 740
closedIssues: 837
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-18T02:17:03Z"
lastCommitAt: "2026-12-06T12:22:09Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["yrashk"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c9de780f3b446d558d42ef47111d3818fda23b747b8712dd6debf5ca78ab722/yrashk/ycxx"
---

# ycxx

**An independent, resident C++26 compiler.** [ycxx.org](https://ycxx.org) · its standard library: [libycxx.org](https://libycxx.org)

ycxx is being built to compile C++26 from source to linked executables by itself: preprocessor,
front end, constant evaluator, code generator, object writer and linker. It is designed not to
run once per translation unit and exit, but to stay resident, hold the whole program's analysis
in memory, and, when a file changes (reported by a file-system watcher, an editor or a build
tool), recompute only what that change can affect.

See the reporting style, examples, and contributor expectations in the [diagnostics guide](https://github.com/yrashk/ycxx/blob/HEAD/docs/guide/diagnostics.md).

## Watch mode demo

Vim edits trigger live rebuilds in ycxx's interactive trace. The demo follows a function through
L1 IR, lowered L2 IR, and codegen byte and relocation counts. A source error shows its file,
line and column. After recovery, objdump shows the emitted x86-64 instructions and the Linux
executable passes its self-check.

[View the GIF at full size](https://github.com/yrashk/ycxx/blob/HEAD/docs/media/ycxx-watch-ir-codegen.gif)
