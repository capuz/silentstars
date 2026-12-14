---
repo: "InauguralSystems/EigenScript"
name: "EigenScript"
description: "A standalone programming language with native observer semantics, closures, dictionaries, error handling, and a self-interpreter — all in a single zero-dependency C binary"
readmeQualityOk: true
url: "https://github.com/InauguralSystems/EigenScript"
language: "Python"
languages: ["Python", "C", "Shell"]
languagePcts: [47, 30, 21]
topics: ["programming-language", "eigenscript", "c", "interpreter", "repl", "self-hosting", "bytecode", "compiler", "deterministic-replay", "jit"]
stars: 5
forks: 8
openIssues: 46
closedIssues: 1419
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2025-11-24T02:02:49Z"
lastCommitAt: "2026-12-14T08:48:21Z"
lastReleaseAt: "2026-04-16T23:53:26Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 96
maintainers: ["InauguralPhysicist"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b41e6c6441a3cc269730c98661f568cb399a615cb626777745511fe759e8f16/InauguralSystems/EigenScript"
discussionCount: 1
---

[Start with the tutorial](https://github.com/InauguralSystems/EigenScript/blob/HEAD/docs/guide/tutorial.md) to run your first program and inspect its history.

These examples describe the development version on `main`, which can be newer
than the version installed from the latest release. The
[built docs and playground](https://inauguralsystems.github.io/EigenScript/#eigenscript-build-version)
identify their exact source commit. For an installed release, use the
[latest release's documentation](https://inauguralsystems.github.io/EigenScript/release-docs.html);
that link's destination is generated at build time from the release tag.

Width arithmetic uses explicit wrapping, checked and saturating builtins.
N5 converts integral floats, then checks the named type range without masking.
Width results are ints; checked overflow raises `value`. `u64` uses int64 bit
patterns. `fround` returns a float after double-to-float32-to-double conversion
(ints convert to double first). See [the width builtins](https://github.com/InauguralSystems/EigenScript/blob/HEAD/docs/reference/BUILTINS.md#width-arithmetic-n9).
