---
repo: "cdutsov/overpass-rust"
name: "overpass-rust"
description: "Rust port of the Overpass API engine"
readmeQualityOk: true
url: "https://github.com/cdutsov/overpass-rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 16
forks: 3
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-07T06:02:31Z"
lastCommitAt: "2026-12-22T12:58:51Z"
lastReleaseAt: "2026-12-21T11:50:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 50
maintainers: ["cdutsov", "Coehill"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bcfbec6865073ca97e854968fd9b96da4470f8466985328898e98dd22b1a753/cdutsov/overpass-rust"
discussionCount: 4
---

# overpass-rust

overpass-rust is a reimplementation of the [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
in Rust. It answers queries on current OpenStreetMap data and gives the same answers as Overpass API
0.7.62, so Overpass Turbo, QGIS, OSMnx, overpy and other clients work with it without changes. It
serves the planet queries of [overpass.ch](https://overpass.ch).

On the same hardware and full-planet data, the median response time was **5 ms with overpass-rust**
and **650 ms with Overpass API 0.7.62.11**. See the [benchmark and method](#speed-on-the-planet).

overpass-rust supports Overpass QL, including areas and evaluators. Import a full-history
file with `overpass import --history` to run `[date:]`, `[diff:]` and `[adiff:]`.
XML input supports the date and diff settings. Use Overpass QL for timeline, retro, compare
and changed. The `out:popup`, `out:custom` and `local` features are unavailable.

## Speed on the planet

Under one second, overpass-rust finished **99.7%** of matching responses and Overpass API
finished **76.6%**.
