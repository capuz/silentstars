---
repo: "ErodeesFleurs/Asterbound"
name: "Asterbound"
description: "An Starbound client taking a more aggressive approach to engine  modernization, performance, and extensibility—while preserving protocol and mod  compatibility."
readmeQualityOk: true
url: "https://github.com/ErodeesFleurs/Asterbound"
language: "C++"
languages: ["C++"]
languagePcts: [96]
topics: ["starbound"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 42
recentReleases: 10
createdAt: "2026-11-10T05:36:40Z"
lastCommitAt: "2026-12-22T08:52:53Z"
lastReleaseAt: "2026-12-18T08:10:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["ErodeesFleurs"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1452249635/f38c9f2a-6ced-456c-80c1-53d0f4f56bbc"
---

# Asterbound

Asterbound is an independently maintained fork of [OpenStarbound](https://github.com/OpenStarbound/OpenStarbound),
derived from [Starbound 1.4.4](https://archive.org/details/starbound_source_code).
It adds engine fixes, Lua-driven interfaces and Vulkan rendering.

**You must own Starbound.** Commercial game assets are not included.

## Installation

1. Check the [Vulkan 1.3 requirements](https://github.com/ErodeesFleurs/Asterbound/blob/HEAD/doc/building.md#graphics-requirements). Download a
   [stable release](https://github.com/ErodeesFleurs/Asterbound/releases/latest) and install
   separately from Starbound and OpenStarbound. [Development builds](https://github.com/ErodeesFleurs/Asterbound/actions)
   are not stable releases. [Nix installations](https://github.com/ErodeesFleurs/Asterbound/blob/HEAD/doc/building.md#nix-on-linux) use `ASTERBOUND_ASSETS` instead of copying the pack.
2. For a standalone installation, copy `assets/packed.pak` from your Starbound installation into Asterbound's `assets/` directory.
3. Back up and [import saves and local mods](https://github.com/ErodeesFleurs/Asterbound/blob/HEAD/doc/building.md#runtime-paths-and-data-import).
