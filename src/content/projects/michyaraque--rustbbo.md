---
repo: "michyaraque/rustbbo"
name: "rustbbo"
description: "Native Rust + wgpu port of the Habbo HTML5 client: instanced GPU renderer, typed feature modules, pixel-exact text and an offline demo hotel."
readmeQualityOk: true
url: "https://github.com/michyaraque/rustbbo"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["game-client", "gamedev", "habbo", "isometric", "pixel-art", "retro", "rust", "websocket", "wgpu"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 10
createdAt: "2026-12-17T18:14:56Z"
lastCommitAt: "2026-12-22T10:30:59Z"
lastReleaseAt: "2026-12-22T03:11:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["michyaraque"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1501052755/22b8db3d-c58b-424e-beac-c47c852b60cf"
---

# Rustbbo

Native port of the Habbo client, in Rust with a wgpu renderer. It talks to the real hotels with your own login
ticket and reads all game data and assets at runtime from the hotel and its CDN; its windows, controls and skins are HTML + CSS
components converted one to one from the original client's layouts.

## Run

```sh
cargo run --release -p client -- --ticket <sso ticket>        # play on your hotel (prefix hhbr./hhtr./… picks the hotel)
cargo run --release -p client -- --demo                       # offline demo hotel on localhost, real assets
cargo run --release -p client -- --demo --snapshot room.png   # headless: render a few seconds into a PNG
```
