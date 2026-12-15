---
repo: "0xdeafcafe/h2r"
name: "h2r"
description: "h2recomp statically recompiles Halo 2 for the original Xbox from your own disc image. Run it natively on macOS and Linux with a Rust runtime, wgpu renderer and community multiplayer."
readmeQualityOk: true
url: "https://github.com/0xdeafcafe/h2r"
homepage: "https://live.forbes.red"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["blam-engine", "engine-development", "halo", "halo-2", "recompilation", "linux", "macos", "original-xbox", "reverse-engineering", "rust"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-11-15T00:21:55Z"
lastCommitAt: "2026-12-15T09:57:27Z"
lastReleaseAt: "2026-11-22T08:01:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 69
maintainers: ["0xdeafcafe"]
openGraphImageUrl: "https://opengraph.githubassets.com/2cb8c0bfeae582ddd443d04e4104b283ca083fe66a75f82f1eb47078871c9b8d/0xdeafcafe/h2r"
---

# h2recomp · Halo 2 on macOS and Linux

Halo 2. The original Xbox one, from 2004. Recompiled to run natively on macOS and Linux. Bring your own disc.

I wrote a static recompiler that takes `default.xbe` off your Halo 2 disc, lifts all 18,700-odd functions to C and gets Clang to compile the lot into a native library. A Rust runtime stands in for the Xbox underneath it, with a [wgpu renderer](https://github.com/0xdeafcafe/h2r/blob/HEAD/docs/engine/native-render/native-renderer.md). No emulator in sight.

You can also play Blood Gulch from Halo 1, with Halo 2's vehicles, in VR. Or play Slayer on Guardian from Halo 3 with Halo 1's health bar. It's all running in Halo 2.

[Play](#run-it) · [Browser](#in-the-browser) · [Platforms](#platforms) · [Halo 1 and Halo 3](#halo-1-and-halo-3-in-halo-2) · [Studio](#studio) · [Lighting](#dynamic-lighting-and-day-night-cycles) · [VR](#halo-2-in-vr) · [Live](https://live.forbes.red) · [Docs](https://github.com/0xdeafcafe/h2r/blob/HEAD/docs/README.md)
