---
repo: "EggyEgged/graninit"
name: "graninit"
description: "Ultra-fast, daily-drivable Linux init system and service supervisor in pure no_std Rust (no libc, zero dependencies)"
readmeQualityOk: true
url: "https://github.com/EggyEgged/graninit"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-29T04:02:12Z"
lastCommitAt: "2026-11-30T19:28:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 12
maintainers: ["EggyEgged"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc1faada22011ea61997423fdec786dec072433d25e8ace5fef552bdca3020e2/EggyEgged/graninit"
---

# graninit

An **experimental** single-process Linux init system and service supervisor written in **pure Rust** (`#![no_std]`, no libc, zero external crates) engineered for **maximum speed and minimum memory footprint**. It is built for **Granola Linux** and other minimal systems: early boot is done natively in PID 1, and `graninit import` turns the services your current init system enables into graninit units. It has booted minimal Alpine, Debian and Arch images built from their stock packages in QEMU (see the [Tested matrix](#tested-matrix)), but it is **not yet a drop-in replacement for systemd, OpenRC, runit, s6 or dinit on a desktop**: there is no `systemd-tmpfiles`, no logind, no socket activation, and no journal.
