---
repo: "TemplarServant/BelthasarProject"
name: "BelthasarProject"
description: "Chrono Trigger (SNES) reimplemented as a native PC game in C, with optional widescreen and 60+ fps. Requires your own copy of the original ROM; no game data is included. Not affiliated with Square Enix."
readmeQualityOk: true
url: "https://github.com/TemplarServant/BelthasarProject"
language: "C"
languages: ["C", "Python"]
languagePcts: [74, 25]
stars: 74
forks: 4
openIssues: 22
closedIssues: 37
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-10-11T13:56:56Z"
lastCommitAt: "2026-12-13T18:08:13Z"
lastReleaseAt: "2026-12-09T21:39:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 35
maintainers: ["TemplarServant"]
openGraphImageUrl: "https://opengraph.githubassets.com/f77ab9aeee4f0c614616c786a95ec33d68b67784b52c89ff715d67206284073f/TemplarServant/BelthasarProject"
---

# BelthasarProject

A native C re-implementation of **Chrono Trigger** (SNES, USA, 1995), checked frame by frame against the original
program running in an embedded SNES core.

BelthasarProject is named after Belthasar, the Guru of Reason who designed the Epoch. The name keeps clear of the "Chrono"
trademark.

> **Legal notice.** This repository contains **no part of the game**: no program code, graphics, music, text or
> data from the cartridge. To use it you need your own dump of **Chrono Trigger (USA)**, made from your cartridge
> with a cartridge reader -- how: [docs/ROM.md](https://github.com/TemplarServant/BelthasarProject/blob/HEAD/docs/ROM.md#dumping-your-cartridge), following the preservation
> community's guide <https://dumping.guide/carts/nintendo/snes>. The engine, the oracle and the setup flow check the
> dump before they use it:
>
> | | |
> |---|---|
> | Size | 4,194,304 bytes (4 MiB), headerless. A 512-byte copier header is accepted and stripped.
