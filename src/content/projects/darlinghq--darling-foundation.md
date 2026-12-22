---
repo: "darlinghq/darling-foundation"
name: "darling-foundation"
description: "The Darling Foundation framework, derived from Apportable Foundation"
readmeQualityOk: true
url: "https://github.com/darlinghq/darling-foundation"
homepage: "https://www.darlinghq.org"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [95]
stars: 20
forks: 45
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 27
recentReleases: 0
createdAt: "2015-11-04T11:33:01Z"
lastCommitAt: "2026-12-22T12:50:35Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 89
undervaluedScore: 72
maintainers: ["LubosD", "cristim", "darling-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7510a0765f90c9d7f0055d8f52a593b358b26cabb20feb5a00f0b970524ec1c/darlinghq/darling-foundation"
---

# Darling Foundation

*Note: GitHub says this repository is based on gnusteps/libs-base. That was true in the past but it has since been replaced with an entirely different base project (Appportable Cocotron, and some others). We are not thousands of commits behind 😆.*

## What's here

This is `Foundation.framework` for [Darling](https://github.com/darlinghq/darling).

| Path | Contents |
|---|---|
| `src`, `include` | The framework and its headers |
| `tools` | The `defaults` and `plutil` commands |
| `services` | `filecoordinationd` |
| `test`, `tests` | Tests |

## Building

This repository is built as part of Darling, where it's the `src/external/foundation` submodule. With a Swift toolchain, the framework also re-exports the Swift Foundation overlay. See the [build instructions](https://docs.darlinghq.org/build-instructions.html).

## Testing

Configure the Darling build with `-DENABLE_TESTS=ON` to build the programs in `test`. The NSXPC ones and their launchd service are installed, with the programs in `/usr/libexec`. The others stay in the build directory.
