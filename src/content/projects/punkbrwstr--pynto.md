---
repo: "punkbrwstr/pynto"
name: "pynto"
description: "Time series analysis in Python using the concatenative paradigm"
readmeQualityOk: true
url: "https://github.com/punkbrwstr/pynto"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2019-05-04T14:10:30Z"
lastCommitAt: "2026-12-27T12:45:55Z"
lastReleaseAt: "2021-08-09T23:23:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 71
undervaluedScore: 44
maintainers: ["punkbrwstr"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe8e784934e73e4ad6c15f4396ed3aa8130bd5aab1307657bb9c29d034dbcd55/punkbrwstr/pynto"
---

# pynto — Composable time series analysis in Python

Define a calculation once and evaluate it over any date range. pynto automatically
loads the history needed for rolling windows, lags and other dependencies.

pynto uses [concatenative programming](https://en.wikipedia.org/wiki/Concatenative_programming_language).
Each operation, called a _word_, is a function from a stack of columns to a new
stack. The `+` operator composes words from left to right, so `f + g` means
“apply `f`, then apply `g` to the resulting stack.” The whole expression is
itself a word you can reuse in larger calculations.
