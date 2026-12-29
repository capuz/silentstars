---
repo: "source-academy/sinter"
name: "sinter"
description: "Source implementation for microcontrollers (e.g. Arduino)"
readmeQualityOk: true
url: "https://github.com/source-academy/sinter"
language: "C"
languages: ["C"]
languagePcts: [76]
topics: ["source", "source-academy", "ev3dev", "virtual-machine", "javascript", "hacktoberfest"]
stars: 5
forks: 8
openIssues: 5
closedIssues: 5
watchers: 3
contributors: 43
recentReleases: 0
createdAt: "2020-02-13T04:02:53Z"
lastCommitAt: "2026-12-29T15:43:01Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 74
undervaluedScore: 71
maintainers: ["martin-henz", "dependabot[bot]", "Akshay-2007-1"]
openGraphImageUrl: "https://opengraph.githubassets.com/08d33120da0efa30c18a4d0923bc3f588af2c00a83f06d4971da953839898f9d/source-academy/sinter"
---

# Sinter

Documentation: <https://docs.sourceacademy.org>.

Name etymology: <strong>S</strong>VML <strong>inter</strong>preter.

This is an implementation of the Source Virtual Machine Language intended for microcontroller platforms like an Arduino. We follow the [Source VM specification](https://github.com/source-academy/js-slang/wiki/SVML-Specification) as in the js-slang wiki. Compile programs for this VM with the [compiler in `tools/compiler`](#compiling-your-own-programs).

For implementation details, see [here](https://github.com/source-academy/sinter/blob/HEAD/vm/docs/impl.md).

## Directory layout

- `vm`: The actual VM library.
- `vm/test`: Some scripts to aid with CI testing.
- `runner`: A simple runner to run programs from the CLI.
- `test_programs`: SVML test programs that have been manually verified to be correct, as well as expected output for automated tests.
- `devices`: Some examples for using Sinter on various embedded platforms.

## Usage notes

Sinter implements most of Source §3, except:
