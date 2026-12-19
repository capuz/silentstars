---
repo: "iic-jku/kpex"
name: "kpex"
description: "Parasitic Extraction for KLayout"
readmeQualityOk: true
url: "https://github.com/iic-jku/kpex"
homepage: "https://iic-jku.github.io/kpex/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 53
forks: 21
openIssues: 46
closedIssues: 339
watchers: 5
contributors: 10
recentReleases: 0
createdAt: "2024-12-02T15:24:39Z"
lastCommitAt: "2026-12-19T16:50:15Z"
lastReleaseAt: "2025-04-15T12:07:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 58
maintainers: ["martinjankoehler", "DawnofGenX"]
openGraphImageUrl: "https://opengraph.githubassets.com/90e92ab2023c845e108f381ba6199b5f1ee3a0c2f59e7223b02d4b681d5b11dc/iic-jku/kpex"
---

# KPEX

KPEX is a parasitic extraction tool for [KLayout](https://klayout.org).
There a multiple engines supported:
  - FasterCap (requires [FasterCap](https://github.com/iic-jku/FasterCap) installation)
  - MAGIC wrapper (requires [MAGIC](https://github.com/RTimothyEdwards/magic) installation)
  - 2.5D engine (**under development**)

Check out the [documentation website](https://iic-jku.github.io/kpex-website) for more information.

## Install

`pip install kpex`

Starting with version `0.12.0`, the PyPI distribution is named `kpex`.
If upgrading an environment that already has `klayout-pex`, uninstall it
before installing `kpex`, or create a fresh environment. Both distributions
install the `kpex`, `pex25d` and `netlist` commands.

For Python callers, change imports from `klayout_pex` to `kpex` and from
`klayout_pex_protobuf` to `kpex_protobuf`. The protobuf schema names and
serialized formats stay the same.

The renamed plugin distributions use the `kpex-plugin-*` prefix. Use releases
that depend on `kpex` in the new environment. Earlier `klayout-pex-plugin-*`
releases still require `klayout-pex` and belong in a separate environment.
