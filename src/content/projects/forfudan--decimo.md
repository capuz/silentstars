---
repo: "forfudan/decimo"
name: "decimo"
description: "An arbitrary-precision arithmetic library for Mojo, written in pure Mojo, with a Pythonic interface. It provides big integer, decimal, binary floating-point, rational, and complex number types, plus a 128-bit fixed-size decimal type."
readmeQualityOk: true
url: "https://github.com/forfudan/decimo"
homepage: "https://decimo.mojo-lang.com/"
language: "Mojo"
languages: ["Mojo"]
languagePcts: [93]
topics: ["mojo", "arbitrary-precision", "decimal", "decimal128", "fixed-point", "integer", "big-number", "floating-point", "arbitrary-precision-arithmetic", "bigdecimal"]
stars: 34
forks: 4
openIssues: 0
closedIssues: 9
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-02-28T08:56:02Z"
lastCommitAt: "2026-12-26T23:44:01Z"
lastReleaseAt: "2026-02-25T20:06:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 62
maintainers: ["forfudan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/940482007/e3560a2a-17f7-4c58-bab8-5f9148ba735d"
discussionCount: 0
---

# Decimo (formerly DeciMojo) 

An arbitrary-precision arithmetic library for [Mojo](https://www.modular.com/mojo), written in **pure Mojo**, with a Pythonic interface. It provides big integer, decimal, binary floating-point, rational, and complex number types, plus a 128-bit fixed-size decimal type. Inspired by Python's `int`, `Decimal` and `Fraction`, MPFR, and C#/.NET's `System.Decimal`. Install it with `pixi add decimo`.

Comes with an interactive arbitrary-precision calculator (REPL + one-shot mode) powered by [ArgMojo](https://github.com/forfudan/argmojo). Install it with `brew install forfudan/tap/decimo`.

The same library is packaged for Python as a near drop-in for the standard library's `decimal`, and a superset of it: the whole of its method surface, plus `pi()`, `e()` and a 128-bit decimal type. Install it with `pip install decimo`.
