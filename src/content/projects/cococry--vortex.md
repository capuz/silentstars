---
repo: "cococry/vortex"
name: "vortex"
description: "high performance, independent wayland compositor"
readmeQualityOk: true
url: "https://github.com/cococry/vortex"
homepage: "https://vortexcomp.org"
language: "C"
languages: ["C"]
languagePcts: [98]
topics: ["high-performance", "high-performance-rendering", "high-performance-ui", "independent", "wayland-compositor"]
stars: 63
forks: 3
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-10-02T19:09:51Z"
lastCommitAt: "2026-12-26T20:46:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 54
maintainers: ["cococry"]
openGraphImageUrl: "https://opengraph.githubassets.com/56743d3e070c0ead39bea13b40fa11ada78093ec5b5b7e650235d63c0c28ffab/cococry/vortex"
---

# vortex

[vortex](https://vortexcomp.org) is an independent wayland compositor written in C.

**TL;DR:** vortex is a completely standalone implementation of a Wayland-based desktop system. It not only implements hardware control, composition and presentation from scratch but also introduces a novel approach to writing Wayland window managers and compositor shells.

## Architecture

In the vortex architecture, `vortex-server` acts as the compositing server, implementing the upstream Wayland protocols required by regular Wayland clients. Being a compositing server, however, it also handles native presentation and composition by default. Anything outside of this scope is not part of the server in the vortex architecture.

Thus, window management and related aspects are delegated to clients of the [vortex protocols](https://github.com/cooccry/vortex-protocols), with the compositor shell itself simply being another client of these protocols.

This architecture makes use of the existing IPC mechanisms of the Wayland protocol while allowing window managers and compositing shells for vortex to be written in **any programming language** with bindings to libwayland-client.
