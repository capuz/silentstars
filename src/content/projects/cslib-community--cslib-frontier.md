---
repo: "cslib-community/cslib-frontier"
name: "cslib-frontier"
description: "A frontier formalization of all of theoretical computer science built atop CSLib."
readmeQualityOk: true
url: "https://github.com/cslib-community/cslib-frontier"
homepage: "https://www.cslib.io/cslib-frontier/"
language: "Lean"
languages: ["Lean"]
languagePcts: [98]
stars: 99
forks: 77
openIssues: 617
closedIssues: 2376
watchers: 3
contributors: 72
recentReleases: 1
createdAt: "2026-10-15T12:08:17Z"
lastCommitAt: "2026-12-17T10:15:48Z"
lastReleaseAt: "2026-11-30T21:55:01Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 41
maintainers: ["SamuelSchlesinger", "dysfunctor", "schoppmp"]
openGraphImageUrl: "https://opengraph.githubassets.com/11768edb4281de7749e85c9ae663a956a45db336a3d3caa94a66f95888bda033/cslib-community/cslib-frontier"
---

# cslib-frontier

We’re building a library of computer science results, from algorithms to cryptography. We write
proofs in Lean, a language that lets a computer check each step. Our work builds on
[CSLib](https://github.com/leanprover/cslib).

## Explore a proof

An employee table has four rows and a department table has three. How can joining them on
department ID give six? Follow the matches by hand, then see how Lean checks the counting rule.
[Read the SQL walkthrough](https://www.cslib.io/cslib-frontier/guide/SQL-Query-Semantics/)
or [browse the guide](https://www.cslib.io/cslib-frontier/guide/). From the
[project site](https://www.cslib.io/cslib-frontier/) you can also explore the
[complexity-class inclusion table](https://www.cslib.io/cslib-frontier/class-inclusions/), the
[codebase and results views](https://www.cslib.io/cslib-frontier/viz/), and
[API declaration search](https://www.cslib.io/cslib-frontier/search.html).

## Use the library

Choose a [published tag](https://github.com/cslib-community/cslib-frontier/releases) matching
your Lean toolchain. For example, once `v4.37.0` is published, a project using Lean 4.37.0 can
add this dependency to `lakefile.toml`.
