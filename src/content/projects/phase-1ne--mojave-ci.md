---
repo: "phase-1ne/mojave-ci"
name: "mojave-ci"
description: "A native 64-bit Rust engine for Fallout: New Vegas. Vanilla first, with code the community can read and build on."
readmeQualityOk: true
url: "https://github.com/phase-1ne/mojave-ci"
homepage: "https://mojaveconservationinitiative.org/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["fallout-new-vegas", "game-engine", "game-preservation", "preservation", "rust"]
stars: 5
forks: 3
openIssues: 39
closedIssues: 16
watchers: 0
contributors: 11
recentReleases: 1
createdAt: "2026-12-22T21:57:32Z"
lastCommitAt: "2026-12-29T14:34:06Z"
lastReleaseAt: "2026-12-29T00:40:46Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 83
undervaluedScore: 60
maintainers: ["5omeOtherGuy", "dangerouslyskippermissions"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1507788851/737c0511-2a93-40ae-9a00-82ede301a466"
---

We're building a native 64-bit Rust engine for Fallout: New Vegas
that anyone in the community can read and build on. Vanilla New Vegas
comes first. Our goal for MCI 1.0 is to run it on a clean install and
load your old saves. Dedicated mod and NVSE support comes after MCI 1.0.

[Website](https://mojaveconservationinitiative.org/) · [3D map](https://mojaveconservationinitiative.org/map) · [Roadmap](#roadmap) · [Open issues](https://github.com/phase-1ne/mojave-ci/issues) · [Contributing](https://github.com/phase-1ne/mojave-ci/blob/HEAD/CONTRIBUTING.md)

## Why we're doing this

The original 32-bit engine can run out of memory while your PC still
has gigabytes free. MCI runs in 64 bits, but much of the game still
uses the 32-bit memory layout. We want to remove that limit while
keeping the file formats that saves and mods rely on.

We use the unmodded PC game as our reference. A normal start doesn't
match it yet because it still turns on fixes that change gameplay. New
mechanics, balance changes and extra content belong in mods.
