---
repo: "Nixitov/Riptide-Native"
name: "Riptide-Native"
description: "A native PC renderer for an Xbox Series title: the title's own D3D12 command stream through real host objects, placed memory and AOT shaders. No per-frame translation, no memory mirroring. N0 complete: it boots to device, queue and a GPU-local resource."
readmeQualityOk: true
url: "https://github.com/Nixitov/Riptide-Native"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["d3d12", "gdk", "native", "renderer", "reverse-engineering", "rust", "windows"]
stars: 5
forks: 9
openIssues: 77
closedIssues: 801
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-12-02T11:28:20Z"
lastCommitAt: "2026-12-07T12:35:05Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 69
maintainers: ["AltewamaPrime", "github-actions[bot]", "Nixitov"]
openGraphImageUrl: "https://opengraph.githubassets.com/cdf49172047e2f6fac845f8973430e50ba1c3c603e7c5a731abac1d027acfcc1/Nixitov/Riptide-Native"
---

# Riptide Native

A native PC renderer for **an Xbox Series title (build 1.0.2.1)**, built by executing the
title's GPU command stream through a renderer we control, with shaders and pipeline state
compiled ahead of time, instead of translating every D3D12 call per frame.

> **Status: N3 in progress; native pack live.** The title creates its own host
> `ID3D12Device` and real queues, fences, allocators, command lists, descriptor heaps
> and resources, and its submitted work reaches real draws and presents. The generated
> [STATUS scoreboard](https://github.com/Nixitov/Riptide-Native/blob/HEAD/docs/STATUS.md) records
> **60735 PSO objects, 19499 draws, 1837 presents**; the progress panel below is rendered from it.

**1/7 milestones done** — 3 partial, 3 not started. PSOs: 60735; draws: 19499; presents: 1837; tests: 930. Snapshot: 2026-12-05.
Details: N0: boot · real device and queues; N1: page model · budget conformance; N2: page-pool registration · overlap contract; N3: 53 PSOs · 3 containers rebuilt · storage read.
