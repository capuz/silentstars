---
repo: "Nixitov/Riptide-Native"
name: "Riptide-Native"
description: "A native PC renderer for an Xbox Series title: the title's own D3D12 command stream through real host objects, placed memory and AOT shaders. No per-frame translation, no memory mirroring. N0 complete: it boots to device, queue and a GPU-local resource."
readmeQualityOk: true
url: "https://github.com/Nixitov/Riptide-Native"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["d3d12", "gdk", "native", "renderer", "reverse-engineering", "rust", "windows"]
stars: 5
forks: 6
openIssues: 64
closedIssues: 544
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-12-02T11:28:20Z"
lastCommitAt: "2026-12-05T19:40:19Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 69
maintainers: ["github-actions[bot]", "AltewamaPrime", "iyazici00"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3063788bcd52a5c7c12219343ea70d5aa201c2db15f8db9cbfba2fb80d683b8/Nixitov/Riptide-Native"
---

# Riptide Native

A native PC renderer for **an Xbox Series title (build 1.0.2.1)**, built by executing the
title's GPU command stream through a renderer we control, with shaders and pipeline state
compiled ahead of time, instead of translating every D3D12 call per frame.

> **Status: N3 in progress; native pack live.** The title creates its own host
> `ID3D12Device` and real queues, fences, allocators, command lists, descriptor heaps
> and resources, and its submitted work reaches real draws and presents. The generated
> [STATUS scoreboard](https://github.com/Nixitov/Riptide-Native/blob/HEAD/docs/STATUS.md) records
> **60145 PSO objects, 223 draws, 74 presents**; the progress panel below is rendered from it.

**1/7 milestones done** — 3 partial, 3 not started. PSOs: 60145; draws: 223; presents: 74; tests: not measured. Snapshot: 2026-12-04.
Details: N0: boot · real device and queues; N1: page model · budget conformance; N2: page-pool registration · overlap contract; N3: 53 PSOs · 3 containers rebuilt · storage read.
