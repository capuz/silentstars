---
repo: "ykmnkmi/native_toolchain_zig.dart"
name: "native_toolchain_zig.dart"
description: "Zig support for Dart's build hooks. Automatically builds and bundles your Zig code with your Dart/Flutter application."
readmeQualityOk: true
url: "https://github.com/ykmnkmi/native_toolchain_zig.dart"
homepage: "https://pub.dev/packages/native_toolchain_zig"
language: "Dart"
languages: ["Dart", "C", "Zig"]
languagePcts: [42, 36, 22]
topics: ["dart", "ffi", "interop", "native-assets", "native-toolchain", "zig"]
stars: 10
forks: 1
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-16T13:00:26Z"
lastCommitAt: "2026-11-28T09:36:04Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 76
undervaluedScore: 45
maintainers: ["ykmnkmi", "kingwill101"]
openGraphImageUrl: "https://opengraph.githubassets.com/b22aa9b5e6f751beb7ac7d1ff41d0962c8ba895187a2bbc50a6d7364f79da0f7/ykmnkmi/native_toolchain_zig.dart"
---

# 🔧 native_toolchain_zig

Build Zig libraries with Dart's [build hooks][dart_hooks] and generate Dart FFI
bindings from exported Zig declarations. The build hook compiles and bundles the
native library; the bindings CLI generates the Dart API that calls it.

The generator reads Zig source directly and uses `zig translate-c` for supported
`@cImport` declarations. You can generate bindings without maintaining a separate
C header for your exported Zig functions.

### Prerequisites

- Dart SDK **3.14.0 or later**, within the Dart 3 release series.
- [Zig][zig_download] installed and available as `zig` on `PATH`.
  CI covers **Zig 0.15.2, 0.16.0, and 0.17.1**.

### Installation

```bash
dart pub add hooks native_toolchain_zig
```

### Project Setup

1. Create your Zig project in `my_project/zig/`:

```
my_package/
├── bin/
│   └── main.dart
├── hook/
│   └── build.dart
├── lib/
│   └── my_package.dart
├── zig/
│   ├── src/
│   │   └── lib.zig
│   ├── build.zig
│   └── build.zig.zon
└── pubspec.yaml
```

2. Create `hook/build.dart`:
