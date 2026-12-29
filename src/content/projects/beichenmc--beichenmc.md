---
repo: "beichenmc/beichenmc"
name: "beichenmc"
description: "A Minecraft server, rewritten in Rust, now re-rewritten in Blood. Java Edition 26.4.1 · 27 native plugins · v1.0.0-alpha.1"
readmeQualityOk: true
url: "https://github.com/beichenmc/beichenmc"
homepage: "https://beichen.uhce.top/"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["minecraft", "minecraft-server", "mit-license", "datapacks", "game-server", "blood", "native-plugins"]
stars: 33
forks: 3
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T13:31:34Z"
lastCommitAt: "2026-12-29T16:57:17Z"
lastReleaseAt: "2026-12-13T19:22:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 38
maintainers: ["hensito701"]
openGraphImageUrl: "https://opengraph.githubassets.com/9481e5f76cd8d38b3e502d4a6aabbf1d5d40b13a4dc2146001317a926824de81/beichenmc/beichenmc"
discussionCount: 0
---

# BeichenMC 北辰

**A Minecraft server, rewritten in Rust, now re-rewritten in [Blood](https://github.com/anomalyco/blood).**

[Alpha release downloads](https://github.com/beichenmc/beichenmc/releases/tag/v1.0.0-alpha.7) · [Archived Rust v0.5.8](https://github.com/beichenmc/beichenmc/releases/tag/v0.5.8)

This Blood alpha targets **Minecraft: Java Edition 26.4.1** (protocol `779`). Use a disposable local world. It is not a production or migration build, and full Vanilla parity is not established. The standalone launcher generates a protocol `779` proxy configuration; a separately configured proxy may have a different backend default.

The Linux x86_64 playtest archive contains `xbeichen`, `xbeichen_proxy`, `xb_pregen`, the `beichenmc` and `beichenmc-geyser` launchers and 14 optional MIT plugins. Linux and Windows staging scripts support both the priority (14) and full (27) plugin sets. The archive header lists the actual contents. Do not mix native plugins from different releases or load Rust-era WASM binaries.
