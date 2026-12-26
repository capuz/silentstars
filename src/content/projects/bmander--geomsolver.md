---
repo: "bmander/geomsolver"
name: "geomsolver"
description: "A declarative mechanical hardware description language"
readmeQualityOk: true
url: "https://github.com/bmander/geomsolver"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 5
forks: 0
openIssues: 40
closedIssues: 409
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-19T04:45:28Z"
lastCommitAt: "2026-12-26T11:35:48Z"
lastReleaseAt: "2026-10-26T20:11:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 97
undervaluedScore: 62
maintainers: ["claude", "bmander"]
openGraphImageUrl: "https://opengraph.githubassets.com/92d9a5d7d436e2a81646161f79da317e46ca9854d83f88c5eda27b5555c4bf70/bmander/geomsolver"
---

# Solvent

A geometric constraint solver and **Solvent**, the declarative language its drawings are written
in. You declare points, lines, arcs, planes and solids, state what must be true of them, and the
solver finds the geometry, then tells you whether the drawing is under-, well- or over-constrained
and which statements are to blame. It's one dependency-free Rust core, compiled to a command-line
compiler (`solventc`) and to WebAssembly for a browser sketcher.

**[Try the sketcher in your browser →](https://bmander.github.io/geomsolver/)**

## Quickstart

To check documents without building anything, install a prebuilt `solventc` (Linux and macOS, x86-64
and arm64; Windows from the [releases page](https://github.com/bmander/geomsolver/releases)):

```sh
curl -fsSL https://raw.githubusercontent.com/bmander/geomsolver/main/scripts/install-solventc.sh | sh
solventc drawing.sv                        # ~/.local/bin/solventc, the primer beside it
```

To build everything, you need Rust and Node.
