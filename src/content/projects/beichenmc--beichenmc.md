---
repo: "beichenmc/beichenmc"
name: "beichenmc"
description: "A fast, MIT-licensed Minecraft: Java Edition 26.4 server built from scratch in Rust — with native datapacks, Paper plugin compatibility, and 27 free WebAssembly plugins."
readmeQualityOk: true
url: "https://github.com/beichenmc/beichenmc"
homepage: "https://beichen.uhce.top"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["minecraft", "minecraft-server", "proxy", "rust", "webassembly", "mit-license", "papermc", "datapacks"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T13:31:34Z"
lastCommitAt: "2026-12-13T19:22:26Z"
lastReleaseAt: "2026-12-13T19:22:31Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 50
maintainers: ["hensito701"]
openGraphImageUrl: "https://opengraph.githubassets.com/8db2afb2ada929f60d2824c93ae80fe903cabd5a7a90a1bf1bfea572237e7193/beichenmc/beichenmc"
discussionCount: 0
---

A fast, MIT-licensed Minecraft: Java Edition 26.4 server built from scratch in Rust.

BeichenMC boots a 26.4 survival world in ~1.4 seconds, runs 4 simultaneous 15-player servers in 1.35 GB of total RAM with zero JVM garbage-collector pauses, generates Overworld terrain 5.7× faster, and spreads mob AI across all your CPU cores. Drop it in an empty folder for a standalone server with **full native datapack support**, **Paper plugin compatibility** via an optional JVM bridge, **27 free zero-JVM WebAssembly plugins**, and a companion multi-version edge proxy when you need more.

## Running

Download the prebuilt binary for **Linux**, **Windows**, or **Linux ARM64** from the [downloads page](https://beichen.uhce.top/downloads) (or import the [Pterodactyl / Pelican egg](https://github.com/beichenmc/beichenmc/blob/HEAD/deploy/pterodactyl/egg-beichenmc.json)).

On Linux:

```sh
chmod +x beichenmc
./beichenmc --extract --accept-eula
./beichenmc nogui
```

On Windows (PowerShell):

```powershell
.\beichenmc-v0.4.2-windows-x86_64.exe --extract --accept-eula
.\beichenmc-v0.4.2-windows-x86_64.exe nogui
```
