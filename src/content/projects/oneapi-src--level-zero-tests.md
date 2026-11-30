---
repo: "oneapi-src/level-zero-tests"
name: "level-zero-tests"
description: "oneAPI Level Zero Conformance & Performance test content"
readmeQualityOk: true
url: "https://github.com/oneapi-src/level-zero-tests"
homepage: "https://spec.oneapi.com/versions/latest/elements/l0/source/index.html"
language: "C++"
languages: ["C++"]
languagePcts: [85]
topics: ["oneapi"]
stars: 66
forks: 72
openIssues: 5
closedIssues: 24
watchers: 17
contributors: 90
recentReleases: 0
createdAt: "2020-03-05T19:13:02Z"
lastCommitAt: "2026-11-30T11:22:13Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 59
maintainers: ["darmroz", "oskarweb", "sluzynsk-intel"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f3b5d95f598c9a3bec2a4748042ce8451c553763af3ebdb2f49b664fb1850e1/oneapi-src/level-zero-tests"
---

# oneAPI Level Zero Tests

oneAPI Level Zero test source repository contains:
 * Conformance test content for validating all features of a oneAPI Level Zero driver.
 * Performance Benchmarks implemented using the oneAPI Level Zero Specification.
 * Tests for validation Level Zero Loader Layers

## Getting Started

**Prerequisites:**
 * Compiler with C++17 support
 * GCC 10 or newer
 * Clang 10 or newer
 * CMake 3.12 or newer

## Build

See the [BUILD](https://github.com/oneapi-src/level-zero-tests/blob/HEAD/BUILD.md) file for build instructions.

## Environment Variables

* `LZT_DEFAULT_DEVICE_IDX` = [`INTEGER`] Identifying the index of the default device to load when calling get_default_device test_harness function.
* `LZT_DEFAULT_DRIVER_IDX` = [`INTEGER`] Identifying the index of the default driver to load when calling get_default_driver test_harness function.
* `LZT_DEFAULT_DEVICE_NAME` = [`STRING`] Identifying the name of the default device to load when calling get_default_device test_harness function.

*NOTE: `LZT_DEFAULT_DEVICE_NAME` will be used if set, otherwise `LZT_DEFAULT_DEVICE_IDX` will be used.*
