---
repo: "SeekyCt/spm-headers"
name: "spm-headers"
description: "Header and symbol library for Super Paper Mario"
readmeQualityOk: true
url: "https://github.com/SeekyCt/spm-headers"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["nintendo", "nintendo-hacking", "nintendo-wii", "paper-mario", "reverse-engineering", "super-paper-mario", "wii"]
stars: 9
forks: 5
openIssues: 6
closedIssues: 2
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2022-12-23T11:22:13Z"
lastCommitAt: "2026-12-12T18:38:08Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 75
undervaluedScore: 70
maintainers: ["SeekyCt", "L5050", "shiken-yme"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae418983806dd3fda12bd59f14c1d6112a3f0bddf968350f027ac22dc07a862b/SeekyCt/spm-headers"
---

# spm-headers
WIP header library for Super Paper Mario.

# Setup

## General

One of the following preprocessor defines should be used for the target game version:
- `SPM_JP0`
- `SPM_JP1`
- `SPM_US0`
- `SPM_US1`
- `SPM_US2`
- `SPM_EU0`
- `SPM_EU1`
- `SPM_KR0`

It is recommended to use this with [git subrepo](https://github.com/ingydotnet/git-subrepo).

## Decomp

For use in decomp, the `include` and `decomp` folders should be added to the include path, and the preprocessor define `DECOMP` should be used.

## Mods

For use in mods, the `include` and `mod` folders should be added to the include path and an lst from `linker` should be used. Mods should include their compiler's standard library headers (do not use `-nostdinc`), though linking it is not required (so `-nostdlib` is fine).

Optionally, you may wish to add the preprocessor define `RELAX_NAMESPACING` to allow omitting the namespaces (for example, `spm::memory::MemWork` becomes `MemWork`).

**Warning**: NW4R headers are probably unsafe to use with GCC currently

# Licensing

All code originally written for this project (everything under the `include`, `decomp` and `linker` directories) is available under the MIT license.
