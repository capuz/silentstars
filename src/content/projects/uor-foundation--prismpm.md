---
repo: "UOR-Foundation/prismpm"
name: "prismpm"
description: "Build, run and ship self-verifying AI applications that just work. From edge to cloud."
readmeQualityOk: true
url: "https://github.com/UOR-Foundation/prismpm"
homepage: "https://uor.foundation/PrismPM"
language: "TeX"
languages: ["TeX"]
languagePcts: [38]
topics: ["active", "computation", "latex", "tier-1-core", "uor", "uor-foundation"]
stars: 6
forks: 6
openIssues: 132
closedIssues: 129
watchers: 0
contributors: 8
recentReleases: 9
createdAt: "2026-08-30T14:47:42Z"
lastCommitAt: "2026-12-27T15:43:35Z"
lastReleaseAt: "2026-11-16T21:55:13Z"
status: "thriving"
tags: ["needs_contributors", "release_machine", "fork_magnet"]
healthScore: 87
undervaluedScore: 75
maintainers: ["trinityinvestor", "github-actions[bot]", "Knapp-Kevin"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe0b5fd5c3d15e8ef5cfce1a693921541b0f329e92fa588985fe0e364c5ff6c2/UOR-Foundation/prismpm"
---

# PrismPM

**Turn a software model into an application you can build, check, and share.**

[Why it exists](#why-prismpm-exists) · [What it provides](#what-this-repository-provides) · [Try prism-code](#try-the-portable-runtime) · [Native Calculator quick start](#calculator-getting-started) · [Verification scope](#verification-scope) · [Development](#development-and-acceptance) · [Reference docs](#key-documents)

## Why PrismPM exists

Software teams often have two versions of the truth: what their design says
the program should do, and what the program actually does. If developers
maintain those separately, the design, code, and test evidence can drift
apart. A passing build alone may not show which behavior was checked.

**PrismPM aims to close that gap.** Developers describe an application
using a controlled, structured model. PrismPM uses that model to generate
software artifacts and collect verification evidence. The goal is to make
the connection between the model, the resulting software, and its checks
something people can inspect rather than simply trust.
