---
repo: "shawnfeng0/ulog"
name: "ulog"
description: "C/C++ logging library and logrotate/logroller (real-time zstd compression) command-line tool"
readmeQualityOk: true
url: "https://github.com/shawnfeng0/ulog"
language: "C++"
languages: ["C++"]
languagePcts: [73]
topics: ["logging", "log", "embedded", "logrotate", "log-compress", "real-time"]
stars: 24
forks: 1
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2019-05-06T20:17:30Z"
lastCommitAt: "2026-12-18T02:53:24Z"
lastReleaseAt: "2025-07-27T20:37:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 54
maintainers: ["shawnfeng0"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b3e631ff7cf1b809c3a2ab028802b11789917d83a99839c3b00dd55b8c2ac33/shawnfeng0/ulog"
discussionCount: 0
---

# ulog

`ulog` is a modern C++17 logging library with an optional C11 bridge, zero-string-preprocessing dispatch, zero-copy async queue integration backed by [`zeroring`](https://github.com/ShawnFeng0/zeroring), orthogonal POSIX file writers, crash-resilient streaming compression, and a standalone [`logroller`](https://github.com/shawnfeng0/ulog/blob/HEAD/tools/logroller/README.md) CLI utility.

## Features

- **Zero-string-preprocessing C++17 core (`ulog::ulog`)**: Header-only `include/ulog/logger.h` (`include/ulog/ulog.h`) checks levels first, captures scalar `CallSite` and `RecordMeta` metadata, and formats with C++20 `std::format` when available or `{fmt}` (>= 9.0 system or fetched v11.1.4).
- **Binary-safe callbacks & zero-copy `ReserveWriter`**: Emits `(void* user_data, const void* data, size_t len)` directly, or writes formatted records straight into reserved queue slots via `ReserveWriter` with two-pass overflow handling.
- **Lock-free configuration hot-switching**: `set_output_level()`, `enable_output()`, `set_format()`, `enable_format()`, and `disable_format()` use `std::atomic` fields and can be updated safely while other threads log.
