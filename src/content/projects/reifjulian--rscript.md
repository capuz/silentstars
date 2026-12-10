---
repo: "reifjulian/rscript"
name: "rscript"
description: "Call an R script from Stata"
readmeQualityOk: true
url: "https://github.com/reifjulian/rscript"
language: "Stata"
languages: ["Stata"]
languagePcts: [92]
stars: 30
forks: 8
openIssues: 0
closedIssues: 6
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2019-01-23T01:48:06Z"
lastCommitAt: "2026-12-10T18:41:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 40
maintainers: ["reifjulian", "mle2718"]
openGraphImageUrl: "https://opengraph.githubassets.com/4df3a13d9cbde16fade514c1d7d97cf5f2a6d8198ec90a8e12fd7beeca997f6d/reifjulian/rscript"
---

# RSCRIPT: call an R script from Stata.

- Current version: `1.2.2 10dec2026`
- Jump to: [`overview`](#overview) [`installation`](#installation) [`platforms`](#platforms) [`usage`](#usage) [`tutorial`](#tutorial) [`update history`](#update-history) [`authors`](#authors)

-----------

## Overview 

`rscript` is a cross-platform [Stata](http://www.stata.com) command that calls an external R script and displays the resulting R output and error messages in the Stata console. It allows the user to supply arguments to the R script, enforce base R version control, and check for required packages.

## Installation

```stata
* Determine which version of -rscript- you have installed
which rscript

* Install the most recent version of -rscript-
net install rscript, from("https://raw.githubusercontent.com/reifjulian/rscript/master") replace
```

## Platforms

`rscript` is compatible with Windows, Mac, and Linux, in both interactive and batch mode. The one exception is batch mode on Windows, which requires Stata 17 (23aug2022 update) or newer, because [older versions of Stata for Windows ignore shell requests in batch mode](https://github.com/reifjulian/rscript/issues/2).
