---
repo: "rustcraft-dev/rustcraft"
name: "rustcraft"
description: "Minecraft game clone written in Rust."
readmeQualityOk: true
url: "https://github.com/rustcraft-dev/rustcraft"
homepage: "https://rustcraft.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["minecraft-clone", "rust-lang", "game", "bevy-engine", "bevy"]
stars: 216
forks: 24
openIssues: 1
closedIssues: 175
watchers: 2
contributors: 16
recentReleases: 2
createdAt: "2024-09-18T09:29:01Z"
lastCommitAt: "2026-12-12T18:36:48Z"
lastReleaseAt: "2026-12-03T12:24:03Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 46
maintainers: ["eztaah", "AudranTourneur"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b0961d6d06fedfcd28d5156c41812f3e6a82d5d0c4f4df3083b5af48dfca008/rustcraft-dev/rustcraft"
---

# Rustcraft

A voxel sandbox with survival, an underworld to go down into, and mini-games on its official
server. Written in Rust with [Bevy](https://bevy.org).

Procedural worlds with biomes, villages, dungeons and caves; survival with hunger, tools, a
furnace, enchantments and hostile mobs; the Abyss, a shaft 400 blocks across down to a boss;
multiplayer on your own server, in a realm, or with friends from a world of Singleplayer; and
mods in Rust compiled to WebAssembly, loaded while the server runs. The whole list:
[what is in the game](https://github.com/rustcraft-dev/rustcraft/blob/HEAD/docs/play/features.md).

## Play

Download the game for **Windows** or **Linux** from the
[Releases page](https://github.com/rustcraft-dev/rustcraft/releases). Extract it and run
`bin/rustcraft`; keep `data/` beside `bin/`.
[Install the game](https://github.com/rustcraft-dev/rustcraft/blob/HEAD/docs/play/install.md) has the details.

Run a server with one command:

```sh
docker run -d --name rustcraft --read-only \
    -v rustcraft-data:/data -p 8000:8000/udp -p 8001:8001/udp \
    ghcr.io/rustcraft-dev/rustcraft/rustcraft-server
```

The player guide:
