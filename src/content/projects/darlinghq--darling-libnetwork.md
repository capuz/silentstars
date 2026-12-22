---
repo: "darlinghq/darling-libnetwork"
name: "darling-libnetwork"
description: "Open-source reimplementation of Apple's libnetwork"
readmeQualityOk: true
url: "https://github.com/darlinghq/darling-libnetwork"
language: "C"
languages: ["C", "Objective-C"]
languagePcts: [48, 47]
stars: 8
forks: 13
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2020-08-25T15:17:33Z"
lastCommitAt: "2026-12-22T12:44:36Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 75
undervaluedScore: 72
maintainers: ["LubosD", "cristim", "bobbyshop-vui"]
openGraphImageUrl: "https://opengraph.githubassets.com/3df9c41d5f87af922f11cc454bef60f0019081ef32bed81186458732cd2e91b4/darlinghq/darling-libnetwork"
---

# libnetwork

An open-source reimplementation of Apple's libnetwork, the library with the `nw_*` C API, for [Darling](https://github.com/darlinghq/darling). It's installed as `/usr/lib/libnetwork.dylib`, and Darling's `Network.framework` re-exports it.

Not all of it is implemented. Set `STUB_VERBOSE` in a program's environment to print the stub functions that it calls.

| Path | Contents |
|---|---|
| `src/nw`, `include/nw` | The library and its headers |
| `submodules/network_cmds` | Link to Darling's `src/external/network_cmds`, for MPTCP |
| `tests` | Tests |

## Building

This repository is built as part of Darling, where it's the `src/external/libnetwork` submodule. It links to Darling's Security framework and LibreSSL. See the [build instructions](https://docs.darlinghq.org/build-instructions.html).

## Testing

There's no test target. The C and Objective-C programs in `tests` are built by hand against `include` and the library, and run with `darling shell`. Most have a header comment that says what they check, and [default-content-contexts.md](https://github.com/darlinghq/darling-libnetwork/blob/HEAD/tests/default-content-contexts.md) shows how to run one.
