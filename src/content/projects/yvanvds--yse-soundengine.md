---
repo: "yvanvds/yse-soundengine"
name: "yse-soundengine"
description: "advanced 3D sound engine"
readmeQualityOk: true
url: "https://github.com/yvanvds/yse-soundengine"
homepage: "http://yvanvds.github.io/yse-soundengine/"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 241
forks: 36
openIssues: 34
closedIssues: 1138
watchers: 20
contributors: 4
recentReleases: 2
createdAt: "2014-01-18T22:05:13Z"
lastCommitAt: "2026-12-29T22:51:37Z"
lastReleaseAt: "2026-10-10T23:32:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 45
maintainers: ["yvanvds"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/16034973/3687d566-6d3c-478e-b0e4-1cbca90ef35b"
discussionCount: 1
---

# libYSE 3.4

libYSE is a cross-platform sound engine written in C++. PortAudio handles audio
I/O on desktop, Oboe (AAudio + OpenSL ES fallback) on Android, and libsndfile
decodes sample files everywhere. Windows, Linux, and Android are all supported
by the CMake build:

- **Windows** — MSYS2 Clang64 (primary) or MSVC
- **Linux** — system Clang or GCC (Ubuntu/Debian, Fedora/RHEL)
- **Android** — NDK r27+, API 26+, arm64-v8a and x86_64 (built via Gradle in `Tests/Android/`)

A flat `extern "C"` ABI (`yse_c/yse_*.h`) is folded into the same shared library
so language bindings (Dart FFI, Python ctypes, …) can call it without C++ ABI
compatibility — enabled by default via the `YSE_BUILD_C_API` option.
