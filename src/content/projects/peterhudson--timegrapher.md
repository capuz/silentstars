---
repo: "peterhudson/timegrapher"
name: "timegrapher"
description: "Open-source mechanical watch timegrapher with per-beat analysis"
readmeQualityOk: true
url: "https://github.com/peterhudson/timegrapher"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 52
forks: 5
openIssues: 234
closedIssues: 1947
watchers: 1
contributors: 4
recentReleases: 6
createdAt: "2026-10-08T17:55:49Z"
lastCommitAt: "2026-12-27T17:27:16Z"
lastReleaseAt: "2026-11-25T22:23:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 42
maintainers: ["claude", "opentimegrapher-gates[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/692ba3ae740168b154a145ad2590a02ae2b73ec5cc943bda11c9973ed7491fed/peterhudson/timegrapher"
---

# Open Timegrapher

Open Timegrapher measures **every beat** of a mechanical watch and keeps
the record. It is an open-source timegrapher. Most timegraphers, including
the open-source [tg](https://github.com/vacaboja/tg) family, average a few
seconds of sound into each reading. Measuring each beat makes two kinds of
analysis possible that no open-source tool offers today:

- **Gear-train analysis over hours or days.** A damaged tooth or an
  eccentric wheel repeats once per turn of its wheel. Searching the rate
  and amplitude for periodic components points at the wheel: the escape
  wheel turns every few seconds, the fourth wheel every minute, the centre
  wheel every hour.
- **Tick-shape measurement.** Each beat has three sounds (unlock,
  impulse, drop). Their timing, levels and separation are measured on each
  pallet stone and reported as figures (see
  [docs/reference/fault-signatures.md](https://github.com/peterhudson/timegrapher/blob/HEAD/docs/reference/fault-signatures.md)).
