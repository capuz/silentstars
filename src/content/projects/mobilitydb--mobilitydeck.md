---
repo: "MobilityDB/MobilityDeck"
name: "MobilityDeck"
description: "Integration of MobilityDB with the data visualization framework Deck.gl"
readmeQualityOk: true
url: "https://github.com/MobilityDB/MobilityDeck"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [47, 29]
topics: ["mobilitydb", "deck-gl", "visual-analytics", "mobility"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2021-08-31T16:00:06Z"
lastCommitAt: "2026-12-29T11:58:00Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 76
undervaluedScore: 52
maintainers: ["estebanzimanyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f74969f596c27888a19946b9fe2156deec0c3a87281b85ffba90f521727dc63/MobilityDB/MobilityDeck"
---

# MobilityDeck
Integration of MobilityDB with the data visualization framework Deck.gl

This work was realized by Fabrício Ferreira da Silva in his [Master's Thesis](https://docs.mobilitydb.com/pub/MobilityDB-Kepler.pdf).

## Trips from a file

`files/` draws the BerlinMOD trips MobilityDB ships for the MEOS examples
(`meos/examples/data/berlinmod_trips.csv`) with deck.gl 9 over MapLibre. Every trip is a temporal
point that [MEOS.js](https://github.com/MobilityDB/MEOS.js) reads from its hex WKB in the browser,
and `meos.js/deckgl` turns the trips into the paths and timestamps of `TripsLayer` on one shared
clock, so the page holds no temporal logic of its own.

It needs Node 22 or later and a browser with WebAssembly Memory64 (Chrome or Chromium 133 or
later, or a recent Firefox). The pages use a MEOS.js newer than its last release, which
`npm run meosjs` builds with Docker into `vendor/meos.js`, once for each commit
`tools/build_meosjs.sh` names.
