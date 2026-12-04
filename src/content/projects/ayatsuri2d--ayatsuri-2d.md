---
repo: "Ayatsuri2D/ayatsuri_2d"
name: "ayatsuri_2d"
description: "操り２DーReal-time 2D puppet animation and rigging. A cross-platform open alternative to Live2D Cubism, with full end to end moc3 support from v3 to v5.3"
readmeQualityOk: true
url: "https://github.com/Ayatsuri2D/ayatsuri_2d"
homepage: "https://ayatsuri-2d.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["2d-animation", "c", "live2d", "moc3", "puppet", "reverse-engineering", "rigging", "rust", "vtuber", "live2d-alternative"]
stars: 27
forks: 2
openIssues: 6
closedIssues: 49
watchers: 3
contributors: 10
recentReleases: 3
createdAt: "2026-09-08T22:09:25Z"
lastCommitAt: "2026-12-04T19:52:00Z"
lastReleaseAt: "2026-12-01T20:09:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 49
maintainers: ["Ryuji-Dev61", "Arzumify"]
openGraphImageUrl: "https://opengraph.githubassets.com/48eef59c770d8f4c7e9554e80deb0c01282e3354fe735e866846fad79fb200eb/Ayatsuri2D/ayatsuri_2d"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/ayatsuri2d"]
discussionCount: 1
---

# 操り2D · Ayatsuri2D

**A free, open-source editor for rigging and animating 2D puppets.**<br>
Bring in your layered artwork, rig it, give it physics, and export a model that
runs in VTube Studio. On Windows, macOS and Linux.

[**Website**](https://ayatsuri-2d.org) · [**Discord**](https://discord.gg/kwJNG69RAA) · [**Download**](#download) · [Features](#features) · [Status](#status) · [Build from source](#build-from-source) · [Docs](#documentation) · [Support the project](#support-the-project)

---

`操り` (*ayatsuri*) is the working of a puppet: the strings, the hands, the
craft of making a jointed figure move as though it were alive. That is what
this software does, and what a rigger does.

## What is it?

Ayatsuri2D is a rigging editor for **Live2D-style models**, the moving 2D
characters used by VTubers, games and visual novels. You start from a layered
drawing, cut each layer into a mesh, and connect the meshes to **parameters**
(head angle, eye open, mouth shape) through deformers. Move a slider and the
drawing turns its head, blinks, and its hair swings.

It reads and writes the formats the rest of the ecosystem already uses:
