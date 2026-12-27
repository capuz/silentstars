---
repo: "libnativeapi/nativeapi-core"
name: "nativeapi-core"
description: "A modern cross-platform C++ library providing seamless, unified access to native system APIs across multiple platforms."
readmeQualityOk: true
url: "https://github.com/libnativeapi/nativeapi-core"
language: "C++"
languages: ["C++"]
languagePcts: [77]
topics: ["nativeapi"]
stars: 44
forks: 19
openIssues: 0
closedIssues: 48
watchers: 3
contributors: 11
recentReleases: 0
createdAt: "2025-03-25T14:14:47Z"
lastCommitAt: "2026-12-27T07:43:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 59
maintainers: ["lijy91"]
openGraphImageUrl: "https://opengraph.githubassets.com/2bfc9a68953050027f7e6d4634ac8d46f72f4ca2d583bb0de8131cf1b941f892/libnativeapi/nativeapi-core"
---

# nativeapi

> **Issues:** Please report bugs and feature requests in [nativeapi issues](https://github.com/libnativeapi/nativeapi/issues). Include the package name, version, operating system, and a minimal reproduction.

A cross-platform C++ library providing unified access to native system APIs — windows, tray icons, menus, displays, keyboard, dialogs, storage and more. It also exposes a C ABI that the language bindings are generated from.

| Linux | macOS | Windows |
|:-----:|:-----:|:-------:|
| ✅ | ✅ | ✅ |

🚧 **Work in Progress**: this library is under active development.

Language bindings: [Flutter](https://github.com/libnativeapi/nativeapi-flutter) · [Rust](https://github.com/libnativeapi/nativeapi-rust) · [C#](https://github.com/libnativeapi/nativeapi-csharp)

## Installation

Requires CMake 3.10+ and a C++17 compiler. On Linux, install the GTK 4 headers (`sudo apt install libgtk-4-dev`; or `libgtk-3-dev` when configuring with `-DNATIVEAPI_LINUX_BACKEND=GTK3` — see [docs/linux-gtk.md](https://github.com/libnativeapi/nativeapi-core/blob/HEAD/docs/linux-gtk.md)).

Add the repository to your project and link the `nativeapi` target:
