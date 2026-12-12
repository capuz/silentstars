---
repo: "Eignex/klause"
name: "klause"
description: "Hybrid solver for unbounded SMT/MILP and finite-domain CSP."
readmeQualityOk: true
url: "https://github.com/Eignex/klause"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
stars: 10
forks: 0
openIssues: 25
closedIssues: 1442
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-05-05T12:15:14Z"
lastCommitAt: "2026-12-12T21:15:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 100
undervaluedScore: 52
maintainers: ["rasros"]
openGraphImageUrl: "https://opengraph.githubassets.com/1254d412e482287e15ee631b3871d5386c8199bcf7a0923e700f2c302b06091e/Eignex/klause"
---

srcset="https://raw.githubusercontent.com/Eignex/.github/refs/heads/main/profile/banner-white.svg">
        srcset="https://raw.githubusercontent.com/Eignex/.github/refs/heads/main/profile/banner.svg">
        src="https://raw.githubusercontent.com/Eignex/.github/refs/heads/main/profile/banner.svg"
        style="max-width: 100%; width: 22em;">

# Klause

Klause is a constraint solver for satisfaction and optimization problems over Booleans, integers and reals. Compile a model once, then solve it under different assumptions. On supported models you can also enumerate solutions, sample alternatives, check assignments, and count possibilities exactly or estimate the count with a stated confidence level.

## Install

TODO

## Model support

Boolean models can express required rules with SAT and add weighted preferences with MaxSAT. Linear optimization can mix integer decisions with continuous quantities. The SMT-LIB frontend supports quantifier-free formulas over Booleans, integers, reals, and fixed-size bitvectors.
