---
repo: "Luthiraa/ascii-map"
name: "ascii-map"
description: "google maps in your terminal"
readmeQualityOk: true
url: "https://github.com/Luthiraa/ascii-map"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-02-14T17:18:28Z"
lastCommitAt: "2026-12-15T23:41:21Z"
lastReleaseAt: "2026-12-15T23:32:37Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 29
maintainers: ["Luthiraa"]
openGraphImageUrl: "https://opengraph.githubassets.com/ede6121b94fbc43e76f3e39ae7b6dc5f5eacc52366e44383dc634923c4347acc/Luthiraa/ascii-map"
---

# ascii-map

A Rust terminal map of real cities with an orthographic 3D camera. The viewer uses shaded building footprints, directional streets, rivers, and parks. The default city views include named landmarks so you can orient yourself as you pan or rotate.

## Demo

[Watch the 16-second demo at 60 fps](https://github.com/Luthiraa/ascii-map/releases/download/v2.1.0/ascii-map-demo.mp4)

## Run

Build with a recent stable Rust toolchain and a native C compiler and linker.

```sh
cargo run --release --locked -- --city toronto
cargo install --path . --locked
```

```sh
ascii-map --address "301 Front Street West, Toronto"
ascii-map --city paris
ascii-map --city tokyo --pitch 42 --bearing 30
ascii-map --lat 41.8902 --lon 12.4922 --zoom 15.5
ascii-map --city chicago --flat
ascii-map --city toronto --snapshot 128x44 --color
ascii-map --city london --snapshot 120x40 --ascii > london.txt
```
