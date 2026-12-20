---
repo: "Moritz72/py4swiss"
name: "py4swiss"
description: "A python package to pair Swiss tournaments"
readmeQualityOk: true
url: "https://github.com/Moritz72/py4swiss"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [65, 35]
stars: 5
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2025-09-28T16:55:55Z"
lastCommitAt: "2026-12-20T14:54:41Z"
lastReleaseAt: "2026-12-17T12:57:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["Moritz72"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2508c280913270f333663e4e54ff5d14083f6408cd0be59b9c3ad8cc7e27a29/Moritz72/py4swiss"
---

# ♟️ py4swiss

*py4swiss* is a python package for pairing Swiss-system chess tournaments.

The code is heavily inspired by [bbpPairings](https://github.com/BieremaBoyzProgramming/bbpPairings)
and also directly utitlizes the maximum weight matching algorithm implemented there.

Supports Windows, Linux (Ubuntu), and macOS.

## 📄 Tournament Report File

For generation of pairings, an input file containing the entire history of the tournament up until this point is
required.
This file needs to be a
[TRF26](https://handbook.fide.com/files/handbook/TRF26.pdf) or
[TRF(x)](https://www.rrweb.org/javafo/aum/JaVaFo2_AUM.htm).

When parsing, malformed lines (with an incomplete or invalid code) will be skipped by default.
Use `--strict` to enable stricter parsing, if desired.

Note that unlike *javafo*, an initial color needs to be provided explicitly.

## 📦 Installation

You can install this package directly from PyPI using `pip` via

```bash
pip install py4swiss
```

If you prefer, you can also install the latest version from the source repository via

```bash
git clone https://github.com/Moritz72/py4swiss.git
cd py4swiss
pip install .
```
