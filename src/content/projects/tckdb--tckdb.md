---
repo: "TCKDB/TCKDB"
name: "TCKDB"
description: "Theoretical Chemical Kinetics Database"
readmeQualityOk: true
url: "https://github.com/TCKDB/TCKDB"
homepage: "https://tckdb.github.io/TCKDB/"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["database", "kinetics", "thermodynamic-properties", "standardization"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 111
watchers: 3
contributors: 4
recentReleases: 1
createdAt: "2019-04-11T20:16:47Z"
lastCommitAt: "2026-12-27T10:20:55Z"
lastReleaseAt: "2026-11-22T19:11:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 89
maintainers: ["calvinp0", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0022d339efcc76e8dd27e915a2abf7eb09fcf5d965cc4a6fcc7072eb566e4252/TCKDB/TCKDB"
---

# TCKDB

TCKDB (Theoretical Chemical Kinetics Database) stores computed thermochemistry
and kinetics together with the calculations behind each number: the geometry,
the level of theory, the program and version, and the workflow that ran it.
You run it yourself, on a laptop or on a server for your group, and talk to it
over an HTTP API or the web interface.

**Documentation:** <https://tckdb.github.io/TCKDB/>

## What it does

- **Chemical identity.** Species, reactions and transition states, each with a
  specific form (stereochemistry, electronic state, isotopes) kept apart from
  the graph that identifies it.
- **Calculations.** Optimisations, frequencies, single points, scans, IRCs and
  path searches (NEB, GSM), with their parameters, input and output geometries,
  and the raw output files.
- **Scientific results.** Statistical mechanics, thermochemistry (NASA
  polynomials, H, S, Cp), rate coefficients (Arrhenius, Chebyshev, PLOG,
  falloff), transport and pressure-dependent networks.
- **Provenance.** Level of theory, program release, workflow tool and
  literature for every record.
- **Review.** Records start unreviewed.
