---
repo: "w0x7y/crabshell"
name: "crabshell"
description: "A full Rust replacement for Quickshell, where your whole shell is a Rust crate"
readmeQualityOk: true
url: "https://github.com/w0x7y/crabshell"
homepage: "https://w0x7y.dev/crabshell/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-11T08:29:18Z"
lastCommitAt: "2026-12-08T17:45:39Z"
lastReleaseAt: "2026-12-06T03:18:58Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["w0x7y"]
openGraphImageUrl: "https://opengraph.githubassets.com/696e888757574ca82cd52a8f69fdc21748d949ced0b46bd9ad11fbb16d3010b4/w0x7y/crabshell"
---

# crabshell

a rust replacement for quickshell for sway, hyprland, niri and other wlroots compositors. your whole desktop shell is a rust crate.

a still bar uses 23.4 MiB of ram (vs quickshell's 125.2 MiB) and sleeps when idle except for the clock; the counter example lands its first frame in 12.9 ms. full docs live at [w0x7y.dev/crabshell](https://w0x7y.dev/crabshell/).

### ai disclosure

ai agents write the code, tests and most of the docs, and other agents review each step against [docs/design.md](https://github.com/w0x7y/crabshell/blob/HEAD/docs/design.md). a person sets the direction, makes the design calls, reads the reviews and checks the results on a real desktop.

### get started

needs rust 1.99+, linux 5.3+, a layer-shell compositor, `pkg-config`, and dev libraries for fontconfig, libpulse, libxkbcommon and libpam. see [the install guide](https://w0x7y.dev/crabshell/docs/install.html) for distro packages, compositor startup or an optional systemd user service, and [packaging/README.md](https://github.com/w0x7y/crabshell/blob/HEAD/packaging/README.md) for prebuilt binaries, nix and the aur.

```sh
cargo install --locked crabshell-cli
crabshell init
crabshell run
```
