---
repo: "cdutsov/overpass-rust"
name: "overpass-rust"
description: "Rust port of the Overpass API engine"
readmeQualityOk: true
url: "https://github.com/cdutsov/overpass-rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 17
forks: 3
openIssues: 5
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-07T06:02:31Z"
lastCommitAt: "2026-12-24T10:50:50Z"
lastReleaseAt: "2026-12-21T11:50:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 48
maintainers: ["cdutsov", "dktue", "Coehill"]
openGraphImageUrl: "https://opengraph.githubassets.com/3352a7562845f69399e2b15e930e16861a042501ac0a620700a0f8bba19531e7/cdutsov/overpass-rust"
discussionCount: 4
---

# overpass-rust

overpass-rust is a Rust reimplementation of the
[Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API).
It answers queries on current and historical OpenStreetMap data and gives the same answers as
Overpass API 0.7.62, apart from [documented differences](#compatibility). Overpass Turbo,
QGIS, OSMnx, overpy and other clients work with it without changes. It serves the planet queries of
[overpass.ch](https://overpass.ch).

On the same hardware with full-planet data, the median response time was **5 ms with overpass-rust**
and **650 ms with Overpass API 0.7.62.11**. See the [benchmark and method](#speed-on-the-planet), or
go straight to [Build and run](#build-and-run).

The [wiki](https://github.com/cdutsov/overpass-rust/wiki) documents the query language with examples,
the output formats, the HTTP API and how to run a server.

## Supported features

overpass-rust supports the Overpass QL query language, including areas and evaluators (expressions
that compute values). Import a full-history file with `overpass import --history` to query data at
an earlier date with `[date:]` or compare dates with `[diff:]` and `[adiff:]`.
