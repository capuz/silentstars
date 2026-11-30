---
repo: "mcol/caught-by-the-fuzz"
name: "caught-by-the-fuzz"
description: "CBTF: A minimalistic fuzz-test runner for R"
readmeQualityOk: true
url: "https://github.com/mcol/caught-by-the-fuzz"
homepage: "https://mcol.github.io/caught-by-the-fuzz/"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["fuzz-testing", "fuzzing", "package-development"]
stars: 6
forks: 2
openIssues: 2
closedIssues: 28
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-11-10T14:03:44Z"
lastCommitAt: "2026-11-30T14:11:59Z"
lastReleaseAt: "2026-07-03T13:36:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 75
maintainers: ["mcol"]
openGraphImageUrl: "https://opengraph.githubassets.com/53f59521266686a820b6a39d3b28131a20eb1a288d5b515a7f27ec35d7cc94ff/mcol/caught-by-the-fuzz"
---

# CBTF: Caught by the Fuzz! A minimalistic fuzz-test runner for R<a href="https://www.youtube.com/watch?v=uJ-mpul94eo"><img src="https://raw.githubusercontent.com/mcol/caught-by-the-fuzz/HEAD/man/figures/logo.png" align="right" height="120" /></a>

experimental](https://img.shields.io/badge/lifecycle-experimental-orange.svg)](https://lifecycle.r-lib.org/articles/stages.html#experimental)

The `CBTF` package implements a very simple mechanism for fuzz-testing
functions in the public interface of an R package.

Fuzz testing helps identify functions that lack sufficient argument
validation, and uncovers sets of inputs that, while valid by function
signature, may cause issues within the function body.

The core functionality of the package is in the `fuzz()` function, which
calls each provided function with a certain input and records the output
produced. If an error or a warning is generated, this is captured and
reported to the user, unless it matches a pattern of whitelisted
messages, as specified in the `ignore_patterns` argument. The objects
returned by `fuzz()` can be inspected with `summary()` and `print()`,
and filtered with `subset()`.
