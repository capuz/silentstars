---
repo: "sirin-interact/Gopher"
name: "Gopher"
description: "Minecraft: Java Edition server core in Go that runs existing Bukkit/Paper plugin jars"
readmeQualityOk: true
url: "https://github.com/sirin-interact/Gopher"
homepage: "https://gophermc.pages.dev/"
language: "Go"
languages: ["Go", "Java"]
languagePcts: [74, 26]
topics: ["bukkit", "golang", "minecraft", "minecraft-server", "papermc"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-27T10:17:57Z"
lastCommitAt: "2026-12-30T10:07:23Z"
lastReleaseAt: "2026-12-30T06:26:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 57
maintainers: ["sirin-interact", "SonYS-SD"]
openGraphImageUrl: "https://opengraph.githubassets.com/396aaf5f36c95392fc0996647966eb2e55c074efdedec452f2b7f8d52f35fdc1/sirin-interact/Gopher"
---

Gopher is a Minecraft: Java Edition server written in Go that runs existing Bukkit, Spigot and Paper plugins.

The network, the tick loop, the world and the storage are Go. Plugins run unmodified in a JVM next to it and talk to the server through shared memory. One binary covers Minecraft 1.21.11, 26.1.2, 26.2, 26.3 and 26.4.1.

There is no stable release yet. Survival is playable and most plugins we tried do their job, but parts of the game are still being built, so keep a backup of any world you care about.

## Performance

| Players | Server | Median tick | 99th percentile | Slowest | Ticks per second | CPU cores in use |
|---:|---|---:|---:|---:|---:|---:|
| 100 | Gopher | 0.9 ms | 1.5 ms | 1.7 ms | 20.0 | 0.6 |
| | Paper | 6.5 ms | 9.4 ms | 11.2 ms | 20.0 | 0.5 |
| 300 | Gopher | 1.8 ms | 2.4 ms | 3.4 ms | 20.0 | 0.8 |
| | Paper | 27.7 ms | 73.9 ms | 106.0 ms | 19.8 | 3.0 |
| 500 | Gopher | 2.9 ms | 3.7 ms | 4.5 ms | 20.0 | 0.9 |
| | Paper | 79.9 ms | 119.1 ms | 128.8 ms | 12.5 | 3.4 |

Median and 99th percentile of other runs:
