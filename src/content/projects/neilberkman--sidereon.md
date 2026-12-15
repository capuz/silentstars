---
repo: "neilberkman/sidereon"
name: "sidereon"
description: "GNSS positioning (SPP/RTK/PPP/DGNSS) and astrodynamics (SGP4, SPK ephemerides, conjunctions) in Rust, with TLE/OMM/RINEX/SP3/RTCM parsing."
readmeQualityOk: true
url: "https://github.com/neilberkman/sidereon"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 21
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-30T07:13:52Z"
lastCommitAt: "2026-12-15T23:36:42Z"
lastReleaseAt: "2026-07-08T18:01:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 37
maintainers: ["neilberkman"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dc997be75c8079fac6fc575fb19f91c67bf8db5ec856e9f1c0a3167a9a4f185/neilberkman/sidereon"
---

# sidereon

GNSS positioning and astrodynamics in Rust, with first-class interfaces in [Python](https://github.com/neilberkman/sidereon-python), [C](https://github.com/neilberkman/sidereon-c), [Go](https://github.com/neilberkman/sidereon-go), [WebAssembly](https://github.com/neilberkman/sidereon-wasm), and [Elixir](https://github.com/neilberkman/sidereon-ex). Reference-validated, and bit-exact to public oracles where it counts.

sidereon is one engine: a Rust core for satellite orbit propagation, GNSS positioning, time and frame transforms, atmosphere models, and the standard exchange formats, exposed through idiomatic interfaces in six languages so the same validated math is reachable wherever you work.

**Live demo: [sidereon.dev](https://sidereon.dev)**: a real-time satellite tracker (globe, ground tracks, coverage, conjunction screening, orbit determination) computed in the browser via the WebAssembly build.
