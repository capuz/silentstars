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
openIssues: 2
closedIssues: 88
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-01T03:26:14Z"
lastCommitAt: "2026-12-28T16:15:47Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 90
undervaluedScore: 54
maintainers: ["dependabot[bot]", "sunsided", "VedantMadane"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1226158898/3576a1a5-4391-4951-ade7-0c16d8cb088f"
---

# room

The classic DOOM engine in Rust: a complete port of
[doomgeneric](https://github.com/ozkl/doomgeneric), with
[winit](https://github.com/rust-windowing/winit) for the window,
[wgpu](https://github.com/gfx-rs/wgpu) for the picture and
[rodio](https://github.com/RustAudio/rodio) for the sound.

No C engine code is left. The Rust code still follows the C original closely, so
it is not idiomatic yet. Contributions are welcome.

## Quick start

You need:

- [Git LFS](https://git-lfs.com/), because the game data and the soundfont are
  stored with it. GitHub's "Download ZIP" does not contain them.
- A recent stable Rust toolchain (at least 1.87).
- A C compiler, which builds a small helper for the tests.
- On Linux, the ALSA headers: `sudo apt install pkg-config libasound2-dev`.

```bash
git lfs install
git clone https://github.com/sunsided/room.git
cd room
cargo run --release
```

This starts the shareware episode, which is included. To play another game, pass
its WAD file:

```bash
cargo run --release -- -iwad /path/to/doom.wad
```

## Options

Everything after `--` goes to the game. With [Task](https://taskfile.dev), use
`task run -- <options>`.
