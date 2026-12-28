---
repo: "punnerud/mpee"
name: "mpee"
description: "Offline routing, multi-vehicle VRP & street geocoding for one downloaded area — Rust engine, driven from Python or a CLI"
readmeQualityOk: true
url: "https://github.com/punnerud/mpee"
homepage: "https://punnerud.github.io/mpee/"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["contraction-hierarchies", "geocoding", "gis", "last-mile-delivery", "logistics", "offline", "openstreetmap", "pathfinding", "python", "route-optimization"]
stars: 22
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-11T19:59:27Z"
lastCommitAt: "2026-12-28T16:13:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 47
maintainers: ["punnerud"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2a4fad2edca2e13bef5000cd3245140db25b84a675785cdf756f8f40034871a/punnerud/mpee"
---

# MPEE — Offline route calculations and optimization

**One Rust engine that replaces the OSRM + VROOM stack** — and equally the
OSRM + PyVRP, OSRM + OR-Tools, Valhalla + VROOM, GraphHopper + OR-Tools, or
Google Distance Matrix + OR-Tools router-plus-solver combos: routing *and*
vehicle-routing optimization in a single process, sharing memory directly.
Download one area once, then route, optimize, and geocode it **fully offline**.

⚡ A 50,000-customer fleet has a 50,000 × 50,000 matrix of times and distances,
**~20 GB** if it is stored. MPEE **never has to**: it streams that matrix within a
**~500 MB** budget, and the solver reads only the nearest neighbours of each stop.
It all runs on the **CPU**; a **GPU**, if there is one, makes the search faster.
