---
repo: "alexscotti/symphony-coreelec"
name: "symphony-coreelec"
description: "Symphony CoreELEC for the Ugoos AM9 Pro: build tooling, A/B slot installer, releases"
readmeQualityOk: true
url: "https://github.com/alexscotti/symphony-coreelec"
language: "Shell"
languages: ["Shell"]
languagePcts: [85]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T04:15:30Z"
lastCommitAt: "2026-12-17T22:57:35Z"
lastReleaseAt: "2026-11-26T00:23:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 54
maintainers: ["alexscotti"]
openGraphImageUrl: "https://opengraph.githubassets.com/493036b7ae83dd4a950a00bb7f9bf8f648c17261ff2e142db6246d6aed114f2c/alexscotti/symphony-coreelec"
---

# Symphony CoreELEC for the Ugoos AM9 Pro

Symphony CoreELEC is a CoreELEC 22 build for one box, the Ugoos AM9 Pro
(Amlogic S6 / S905X5). It is aimed at playing Blu-ray and UHD Blu-ray disc
structures as the disc intended: Dolby Vision dual-layer (FEL) content,
BD-J and HDMV disc menus, and lossless audio passthrough. It also adds a way
to update the box from a browser with a one-step rollback.

It is built entirely from source, and every change on top of official
CoreELEC is an ordinary, reviewable git commit. Nothing is carried as a
binary blob or an unexplained patch set.

> Status: built and used daily on one AM9 Pro. Only the AM9 Pro is built
> and tested; the image is CoreELEC's Generic image, and no other board
> images are produced.

## Background and purpose

I have a large collection of movies, heavy on UHD Blu-ray, ripped from discs
that I own with MakeMKV (and sometimes DVDFab) into full disc directory
(BDMV) structures. They are played through a custom UI of my own that drives
playback on external players through a driver architecture, with drivers
for Oppo, Dune and Zidoo players.
