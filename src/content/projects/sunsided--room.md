---
repo: "sunsided/room"
name: "room"
description: "Doomgeneric re-implemented in Rust. Rip and tear down undefined behavior."
readmeQualityOk: true
url: "https://github.com/sunsided/room"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["doom", "doomgeneric", "game-programming", "rust", "game-port"]
stars: 9
forks: 5
openIssues: 14
closedIssues: 76
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-01T03:26:14Z"
lastCommitAt: "2026-12-28T13:54:16Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "fork_magnet"]
healthScore: 84
undervaluedScore: 42
maintainers: ["dependabot[bot]", "sunsided", "VedantMadane"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1226158898/3576a1a5-4391-4951-ade7-0c16d8cb088f"
---

# room

A complete Rust port of [doomgeneric](https://github.com/ozkl/doomgeneric) using
[winit](https://github.com/rust-windowing/winit) and [wgpu](https://github.com/gfx-rs/wgpu)
for the platform layer.

## What is this?

`room` is a **complete Rust port** of the classic DOOM engine based on
[doomgeneric](https://github.com/ozkl/doomgeneric). Every engine module has
been rewritten in native Rust; no C engine code remains linked. However, it is not
idiomatic Rust yet, and contributions are welcome.

The port was done **module-by-module**:

1. Each module was rewritten in Rust inside `room/src/doom/` and exported
   with `#[no_mangle] extern "C"` so the linker picked the Rust symbol
   instead of the C one.
2. Once replaced, the corresponding `.c` file was removed from
   `doomgeneric-sys/build.rs`.
3. The platform layer (window creation, GPU rendering, keyboard input) is
   pure Rust, built on [winit](https://github.com/rust-windowing/winit)
   and [wgpu](https://github.com/gfx-rs/wgpu).

The `lib_sources` list in `doomgeneric-sys/build.rs` is now empty — all engine
subsystems (`r_draw`, `p_setup`, `z_zone`, `g_game`, `d_main`, and every other
module) are native Rust.
