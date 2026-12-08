---
repo: "xXJSONDeruloXx/fliwheel"
name: "fliwheel"
description: "HLE iPod clickwheel games emulator"
readmeQualityOk: true
url: "https://github.com/xXJSONDeruloXx/fliwheel"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-25T20:29:36Z"
lastCommitAt: "2026-12-08T17:58:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 20
maintainers: ["xXJSONDeruloXx"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e10e10e88ced54c8459e49c0337cd5cc3ccda61c3d80c8cede3916ba08f5b92/xXJSONDeruloXx/fliwheel"
---

# fliwheel

`fliwheel` is a clean working repository for progressively improving emulation of
decrypted iPod click-wheel games.

The initial code baseline is the decrypted-game HLE from the `clicky` fork. It
keeps the ARM interpreter, EAPP loader, OpenGLES emulation, live framebuffer
path, DMA overlays, input plumbing, game probes, and the existing per-game
research notes. The repository is deliberately separate so new experiments can
be measured against a known baseline without rewriting the original checkout.

## Current baseline

The starting point is clicky commit `d1d735973f404ca53cd3e4b9f6e4e3dcb38b4df1`.
The baseline runs decrypted `Games_RO/<bundle-id>` directories through the
experimental EAPP HLE. It is not yet a full RetailOS boot path and it does not
load encrypted `.ipg` packages.

The current compatibility assessment is recorded in
[`docs/game_tests/20260826_interactive_matrix.md`](https://github.com/xXJSONDeruloXx/fliwheel/blob/HEAD/docs/game_tests/20260826_interactive_matrix.md).

## Quick start

```sh
cargo build --release -p fliwheel-desktop --bin eapp
TIMEOUT_SECONDS=8 ./scripts/test_decrypted_games.sh /path/to/Games_RO
```
