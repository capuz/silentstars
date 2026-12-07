---
repo: "arnodoelinger/tracel"
name: "tracel"
description: "A fast, modern block logging and rollback system."
readmeQualityOk: true
url: "https://github.com/arnodoelinger/tracel"
homepage: "https://modrinth.com/plugin/tracel"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
topics: ["logging-system", "minecraft-logging", "minecraft-plugin", "coreprotect-alternative", "rollback-system", "minecraft"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-11T12:44:43Z"
lastCommitAt: "2026-12-07T14:04:19Z"
lastReleaseAt: "2026-10-08T16:54:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 54
maintainers: ["arnodoelinger"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0e02d417011c0bbf51f33b4240597d46f9d171ca826bc61ed92bc5dc6c57a47/arnodoelinger/tracel"
---

# Tracel

Tracel is a logging and rollback system for Paper, Folia and their forks. Click a block to see who placed, broke or opened it.

Run one command, and every block *and every item* goes back where it came from — even if it was crafted into something else,
stashed in an ender chest or dropped on death.

# What it records

If something changed, Tracel knows who did it and when — and can undo it.

- **Blocks** — placed, broken, exploded, burned, etc.
- **Containers** — what was taken, stored and moved between them
- **Items** — pickups, drops, crafts, trades, fishing
- **Entities** — spawns, kills, tames, breeding, leashes, vehicles, etc.
- **Players** — chat, commands, joins, deaths, teleports, hits, shots, experience
- **Nature** — fire, growth, flowing liquids and the rest of the world acting on its own
- **Edits** — WorldEdit, FAWE, and vanilla commands

And when something slips past every event — another plugin, a datapack, a command block quietly rewriting the world, Tracel still notices the change. Even blocks changed before Tracel was installed don't go blank.
