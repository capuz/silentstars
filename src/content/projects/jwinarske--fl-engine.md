---
repo: "jwinarske/fl-engine"
name: "fl-engine"
description: "A Rust port of the Flutter engine. Hosts the Dart VM from Rust (AOT and JIT, dart:io, FFI-first natives); runs libapp.so from the Flutter tooling. Targets embedded Linux on x86_64, aarch64 and riscv64."
readmeQualityOk: true
url: "https://github.com/jwinarske/fl-engine"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["aarch64", "dart", "dart-vm", "embedded-linux", "embedder", "ffi", "flutter", "flutter-engine", "riscv64", "rust"]
stars: 10
forks: 1
openIssues: 27
closedIssues: 61
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-10-27T11:36:01Z"
lastCommitAt: "2026-12-28T16:15:38Z"
lastReleaseAt: "2026-12-06T19:37:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 54
maintainers: ["jwinarske"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1435644264/7cd2c0df-6390-4546-b804-defc5aedc120"
---

# fl-engine

A Flutter engine in Rust, for embedded Linux. It runs the `libapp.so` the Flutter tooling builds, on a board with no display server, and draws dart:ui through [emblema](https://github.com/jwinarske/emblema), a Rust renderer for Vulkan and GLES.

20 of the apps here are checked against the stock engine: flutter_tester with Impeller renders the golden, fl-engine renders the same app at the same size, and CI compares the two frames pixel by pixel.

## What runs

* [Wonderous](https://github.com/gskinnerTeam/flutter-wonderous-app): every screen but its videos, and on a Raspberry Pi 4's touch panel over KMS ([docs/wonderous.md](https://github.com/jwinarske/fl-engine/blob/HEAD/docs/wonderous.md))
* Those 20 apps: shapes, paths and path ops, text, images, gradients, the blend modes, color and image filters, shadows, masks and meshes, textures, fragment shaders and the images they sample, fragment shaders as image filters, matrix image filters, Material, and input
* Input: keys, text input, mouse, touch, touchpad and scrolling, from the seat's devices or a script
* Dart: AOT and JIT, dart:io (HTTPS included), isolates, FFI both directions, Dart plugins and the desktop texture…
