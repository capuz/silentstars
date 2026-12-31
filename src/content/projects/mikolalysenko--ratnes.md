---
repo: "mikolalysenko/ratnes"
name: "ratnes"
description: "A hardware-accurate NES emulator in Rattle that doubles as a formal semantics of the console. We have nintendo at home."
readmeQualityOk: true
url: "https://github.com/mikolalysenko/ratnes"
language: "Python"
languages: ["Python", "C"]
languagePcts: [75, 20]
stars: 134
forks: 8
openIssues: 27
closedIssues: 39
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-12-19T14:07:01Z"
lastCommitAt: "2026-12-31T11:24:21Z"
lastReleaseAt: "2026-12-31T06:01:19Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 32
maintainers: ["mikolalysenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d39b4bca3e77a8091b50e43f7f6814d3fac672a923220aab5a5da8b15957daf/mikolalysenko/ratnes"
---

# ratnes

A formally verified, cycle-accurate NES emulator written in [Rattle](https://github.com/anthropics/rattle) (x86-64 Linux), built to find optimal speedruns and **prove** that no input sequence can finish faster.

- **Pure, verified console.** The entire machine — CPU, PPU, APU, DMA, bus, controllers, `607` cartridge mappers, Famicom Disk System, and Vs. System — is one pure function (`Nes::cycle`) stepped one CPU cycle and one PPU dot at a time, proved total and memory-safe in CI with zero `unsafe` and zero axioms. Every hardware chance variable (power-on RAM, clock alignment, chip revision) is an explicit parameter.
- **Pinned to real silicon.** `ratnes` matches real consoles across every judged hardware test suite, passes `2.56M` per-cycle 6502 traces, matches Visual 2A03/2C02 transistor netlists across all four NTSC power-on clock alignments, and boots `2,181 / 2,182` commercial games across 132 mappers with zero crashes.
- **Untrusted search, proved verification.** Any tool in any language can search for routes or lower bounds; small machine-checked verifiers proved sound against `Nes::cycle` decide whether a claim holds.
