---
repo: "tinuxongit/calcite"
name: "calcite"
description: "A Minecraft: Java Edition server rewritten from scratch, bug for bug."
readmeQualityOk: true
url: "https://github.com/tinuxongit/calcite"
homepage: "https://calcite.commonpowered.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["minecraft", "minecraft-performance", "minecraft-server", "rust"]
stars: 68
forks: 11
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-07T22:50:31Z"
lastCommitAt: "2026-12-11T19:57:24Z"
lastReleaseAt: "2026-12-10T13:00:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 40
maintainers: ["tinuxongit"]
openGraphImageUrl: "https://opengraph.githubassets.com/953d050701dd9384b3c812994d82dd75af2adde0a90cfb1a3c053cca170b5976/tinuxongit/calcite"
---

A Minecraft: Java Edition server written from scratch in Rust.

Calcite runs your world the same way the vanilla server does, down to the bugs that farms and redstone builds rely on, while using much less memory and CPU. Point it at an existing world and it carries on where vanilla left off.

## Running

Grab the latest build from the [downloads page](https://calcite.commonpowered.com/downloads.html). The [docs](https://calcite.commonpowered.com/docs.html) show how to start it on Linux and Windows, and cover moving a world over, settings, hosting panels and updating.

## Building

You need a recent stable Rust toolchain, `curl`, `jq`, `unzip` and an internet connection. The first script downloads the vanilla server that Calcite is built and checked against.

```sh
tools/vanilla.sh
cargo build --release -p calcite-server
```

The binary lands in `target/release`. Add `--features gui` to include the server window.

On Windows, run the same commands in Git Bash with Rust's GNU toolchain and [MinGW-w64](https://github.com/niXman/mingw-builds-binaries/releases) on your PATH. MSVC can't compile one of the C dependencies.
