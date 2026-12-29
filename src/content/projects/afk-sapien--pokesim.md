---
repo: "afk-sapien/PokeSim"
name: "PokeSim"
description: "Self-hosted Pokémon Red/Blue/Yellow and Gold/Silver/Crystal adventures that play themselves. Watch, collect and trade in your browser."
readmeQualityOk: true
url: "https://github.com/afk-sapien/PokeSim"
homepage: "https://github.com/afk-sapien/PokeSim/releases/latest"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["docker", "gameboy", "pokemon", "python", "self-hosted"]
stars: 66
forks: 4
openIssues: 4
closedIssues: 41
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-10T19:52:09Z"
lastCommitAt: "2026-12-28T23:16:01Z"
lastReleaseAt: "2026-09-20T16:20:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 37
maintainers: ["afk-sapien", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbe628ee5533b1086e8ab8fcf2f83567481e91359559eca771c4889154d20c4c/afk-sapien/PokeSim"
discussionCount: 3
---

# PokeSim

**Pokémon Red, Blue, Yellow, Gold, Silver and Crystal that play themselves while you're away.**

Watch an automatic player catch Pokémon, earn badges and challenge the League in
your browser. Take control whenever you like, then hand the adventure back.
Everything runs locally, with no model API or subscription.

**Bring your own legally dumped ROMs. None are included, and PokeSim never downloads them.**

## Quickstart

On an x86-64 or 64-bit ARM machine with Docker Compose:

```sh
curl -fL --retry 3 --create-dirs -o pokesim/compose.yaml https://github.com/afk-sapien/PokeSim/releases/latest/download/compose.quickstart.yaml
cd pokesim
docker compose up -d --wait
```

Open [localhost:8930](http://localhost:8930), add your ROM in Settings → Game cartridges
and create an adventure. Other platforms and the desktop install are under [Install](#install).

**Hardware:** each running adventure is one process. At 4x speed it uses 5 to 20% of one
CPU core, about 300 MB of RAM for Red, Blue or Yellow and about 150 MB for Gold, Silver or
Crystal. Max speed can use a full core. The Library itself needs about 170 MB.
