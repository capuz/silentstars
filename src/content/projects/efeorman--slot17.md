---
repo: "efeorman/Slot17"
name: "Slot17"
description: "Recognises TETRA radio bursts by their public ETSI training pattern. Research tool; not a police detector."
readmeQualityOk: true
url: "https://github.com/efeorman/Slot17"
homepage: "https://discord.gg/rSFPWSWNfh"
language: "Python"
languages: ["Python"]
languagePcts: [59]
stars: 10
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-18T21:53:09Z"
lastCommitAt: "2026-12-26T20:27:43Z"
lastReleaseAt: "2026-11-26T13:55:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 52
maintainers: ["efeorman"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7f897ae4363df8c49d073708d1d2071f4d709b8a86b077043d5f97dbf5aca5d/efeorman/Slot17"
---

# Slot17

Slot17 is a research tool that recognises TETRA radio bursts by the public training pattern that the ETSI standard (EN 300 392-2) puts inside every burst. A Raspberry Pi with a radio receiver, for example in a car, listens to the band (these guides call it **the Pi**), and a phone or web page shows what it hears, with signal bars and an optional sound.

TETRA is a digital radio standard. In many countries emergency services are among its users.

**Slot17 is not a police or emergency-vehicle detector, and it is not a product.** It shows that a radio transmitted and how strong the signal was; nothing more. See [LEGAL.md](https://github.com/efeorman/Slot17/blob/HEAD/LEGAL.md) before you build or use it.

> **What a match means:** a TETRA radio transmitted and the receiver heard it. A match does **not** identify police, an ambulance, a radio or a vehicle, and it does not measure distance. A vehicle whose radio is silent is invisible. Radios in buildings, parked cars or carried on foot look the same as one coming towards you. [TETRA-SIGNALS.md](https://github.com/efeorman/Slot17/blob/HEAD/docs/design/TETRA-SIGNALS.md) explains why.
