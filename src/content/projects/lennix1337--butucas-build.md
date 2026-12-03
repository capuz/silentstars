---
repo: "lennix1337/butucas-build"
name: "butucas-build"
description: "Butuca's Build: a Rust compatibility layer (Xbox Series D3D12.X to Windows D3D12, NVIDIA RTX) and shader recompiler. Bring your own lawfully obtained copy: no game files here. Not affiliated with any developer, publisher or console maker."
readmeQualityOk: true
url: "https://github.com/lennix1337/butucas-build"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 11
forks: 0
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-01T19:47:38Z"
lastCommitAt: "2026-12-03T03:00:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 16
maintainers: ["lennix1337"]
openGraphImageUrl: "https://opengraph.githubassets.com/77d655929edbd7cab0124733d6537f5d0148fbf0276948701e08ce9a1f72b67e/lennix1337/butucas-build"
---

# Butuca's Build

*A line of the VIctory compatibility layer.*

Runs an Xbox Series title's own code natively on Windows, on an **NVIDIA RTX** card, from files **you** supply. A loader
maps the title's x86-64 image, console calls are answered by Windows ones, console D3D12.X goes to the host's D3D12, and
console shaders are recompiled to DXIL. Written in Rust.

> **No game is in this repository, nor any part of one.** It is of use only with a copy you obtained lawfully. It offers, links to
> and helps with no other, and does not endorse piracy. Not affiliated with or endorsed by any game developer, publisher,
> console or graphics card maker. Read [LEGAL.md](https://github.com/lennix1337/butucas-build/blob/HEAD/LEGAL.md) and [docs/asset-policy.md](https://github.com/lennix1337/butucas-build/blob/HEAD/docs/asset-policy.md).

## Where it stands (1 December 2026)

**The goal is 60 fps at p95 (16.7 ms), without frame generation, with nothing missing from the picture. It is not met: 41 fps now.**
