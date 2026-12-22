---
repo: "pinedra-collection/collection"
name: "collection"
description: "Pinedra Collection is a collection of games, apps and demos using Pinedra GPU, a 3D GPU core for the MiSTer FPGA."
readmeQualityOk: true
url: "https://github.com/pinedra-collection/collection"
language: "C"
languages: ["C", "Shell"]
languagePcts: [74, 21]
topics: ["mister-fpga"]
stars: 9
forks: 7
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 8
recentReleases: 10
createdAt: "2026-12-02T09:44:26Z"
lastCommitAt: "2026-12-22T10:40:00Z"
lastReleaseAt: "2026-12-04T15:28:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 70
maintainers: ["catallo", "Turbochop", "asturur"]
openGraphImageUrl: "https://opengraph.githubassets.com/80538eabffe7414b170ff4bcd78b8da8f199f182c73df372910a95a8bfa15269/pinedra-collection/collection"
---

# Pinedra Collection

Pinedra Collection is a collection of games, apps and demos for the MiSTer FPGA, drawn by
[Pinedra GPU](https://github.com/catallo/pinedra-gpu), a 3D GPU core. It lists the titles, installs their
files from game data you own, downloads the free ones, keeps their settings, plays their music, and starts
them.

## Installing

**With update_all** (your MiSTer on the network):

1. Download [downloader_pinedra_gpu.ini](https://raw.githubusercontent.com/pinedra-collection/db/main/downloader_pinedra_gpu.ini)
   and put it into your SD card's top folder, next to `downloader.ini`.
2. Run `update_all`. It fetches Pinedra's files, and keeps them up to date every time you run it again.
3. Once: in MiSTer's menu, Scripts, then `pinedra_setup`.
4. Start **Pinedra Collection** from the "Pinedra Collection" folder in MiSTer's menu. It shows every title,
   installs the ones you pick from your own copy of the game, and downloads the free ones.
