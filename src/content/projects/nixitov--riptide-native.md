---
repo: "Nixitov/Riptide-Native"
name: "Riptide-Native"
description: "A native PC renderer for an Xbox Series title: the title's own D3D12 command stream through real host objects, placed memory and AOT shaders. No per-frame translation, no memory mirroring. N0 complete: it boots to device, queue and a GPU-local resource."
readmeQualityOk: true
url: "https://github.com/Nixitov/Riptide-Native"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["d3d12", "gdk", "native", "renderer", "reverse-engineering", "rust", "windows"]
stars: 5
forks: 3
openIssues: 62
closedIssues: 469
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-12-02T11:28:20Z"
lastCommitAt: "2026-12-04T20:27:41Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 97
undervaluedScore: 62
maintainers: ["AltewamaPrime", "github-actions[bot]", "Quat3rnion"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e19632d11ac4fe8ee046065a38fc3767221f1f5f1df7dbefb02ae0693abfeec/Nixitov/Riptide-Native"
---

# Riptide Native

A native PC renderer for **an Xbox Series title (build 1.0.2.1)**, built by executing the
title's GPU command stream through a renderer we control, with shaders and pipeline state
compiled ahead of time, instead of translating every D3D12 call per frame.

> **Status: N0 complete; nothing renders yet.** The title boots with our loader and
> creates its own host `ID3D12Device`, real queues, fences, allocators, command lists,
> descriptor heaps and resources. The generated progress panel below records the
> current PSO/draw/present counts and the next wall.

**1/7 milestones done** — 3 partial, 3 not started. PSOs: 60145; draws: 223; presents: 74; tests: not measured. Snapshot: 2026-12-04.
Details: N0: boot · real device and queues; N1: page model · budget conformance; N2: page-pool registration · overlap contract; N3: 53 PSOs · 3 containers rebuilt · storage read.

This is **not** a fork of the Riptide translator. It is the successor project the
translator's measurements argue for. The translator stays where it is; this repository
starts from zero at N0.
