---
repo: "uniplexed/neomillie"
name: "neomillie"
description: "NeoMillie: Neo Geo cartridge and CD cores for the Analogue Pocket, from the MiSTer Neo Geo RTL"
readmeQualityOk: true
url: "https://github.com/uniplexed/neomillie"
language: "SystemVerilog"
languages: ["SystemVerilog", "Python"]
languagePcts: [67, 23]
topics: ["analogue-pocket", "fpga", "mister", "neo-geo", "neo-geo-cd", "openfpga"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-11-05T13:42:05Z"
lastCommitAt: "2026-12-15T15:07:17Z"
lastReleaseAt: "2026-12-15T15:07:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 48
maintainers: ["uniplexed", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1447050702/0100efa3-fe6d-42c4-911b-94a02cd439bd"
fundingLinks: ["CUSTOM:https://www.paypal.com/donate/?hosted_button_id=A72RAVHX98628"]
---

# NeoMillie

NeoMillie plays Neo Geo AES, MVS and CD games on the Analogue Pocket, as two openFPGA cores: one for cartridge games and one
for Neo Geo CD discs. The console's chips are MiSTer's Neo Geo RTL, and we wrote the layer around them that the Pocket needs: the
loader, the memory chips, video, audio and the menu. On MiSTer an ARM processor does that work in software, and the
Pocket has none, so the layer is hardware. The CD core does the same for the CD drive, which MiSTer also runs as ARM
software.

| Core | What it runs |
|---|---|
| `uniplexed.NeoMillie` | Cartridge games, as a home console (AES) or an arcade board (MVS) |
| `uniplexed.NeoMillieCD` | Neo Geo CD discs, as the original Neo Geo CD at single speed or as a CDZ at double speed |
