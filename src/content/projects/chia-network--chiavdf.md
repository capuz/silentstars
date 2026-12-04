---
repo: "Chia-Network/chiavdf"
name: "chiavdf"
description: "Chia VDF utilities"
readmeQualityOk: true
url: "https://github.com/Chia-Network/chiavdf"
language: "C++"
languages: ["C++"]
languagePcts: [77]
topics: ["vdf", "timelord", "vdf-client", "vdf-bench", "chia-blockchain", "chia"]
stars: 71
forks: 94
openIssues: 0
closedIssues: 30
watchers: 36
contributors: 38
recentReleases: 0
createdAt: "2020-03-10T19:34:31Z"
lastCommitAt: "2026-12-04T19:57:31Z"
lastReleaseAt: "2020-05-04T17:08:27Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 56
maintainers: ["hoffmang9", "arvidn", "cameroncooper"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fd5c5237fcbabfd8a2a1d82f97bcbd1e80dd33323b7c28ef209e7aa32519bbb/Chia-Network/chiavdf"
---

# Chia VDF

## What this repository provides

chiavdf implements the Verifiable Delay Function used by Chia's timelord. It
builds on Linux (x86_64 and arm64), macOS (Intel and Apple Silicon), and
Windows (x64), and produces:

- `vdf_client` - the CPU software timelord client.
- `vdf_bench` - a CPU benchmark for estimating iterations per second.
- `hw_vdf_client` and `hw_test` - the Chia VDF ASIC client and board test.
- `emu_hw_vdf_client` and `emu_hw_test` - hardware-free emulators for CI and
  development.
- The `chiavdf` Python bindings used by chia-blockchain to validate proofs of
  time, plus optional `chiavdfc` shared/static libraries.

CI builds the CPU and ASIC binaries on all of those platforms. The ASIC
emulator tests run without a board.

## Install a published build

Release binaries are available through Homebrew, winget, and apt. These
channels install the same binaries as the GitHub release archives.

### macOS

Install through the [Chia Homebrew tap](https://github.com/Chia-Network/homebrew-chia):

```bash
brew install chia-network/chia/chiavdf
```
