---
repo: "Seiraiyu/ryucad"
name: "ryucad"
description: "CAD for AI agents. A from-scratch Rust B-rep kernel (ryukei), an agent CLI and JSON-RPC session, models as text files in Git, a live viewer, STEP/STL/3MF/USD, and PDM."
readmeQualityOk: true
url: "https://github.com/Seiraiyu/ryucad"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["3d-modeling", "agentic", "ai-agents", "brep", "cad", "cad-kernel", "cli", "computational-geometry", "eda", "geometry-kernel"]
stars: 5
forks: 1
openIssues: 192
closedIssues: 1079
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-14T22:04:05Z"
lastCommitAt: "2026-12-28T13:25:12Z"
lastReleaseAt: "2026-10-27T05:10:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 65
maintainers: ["stonelyd"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6ceef686779c39a31c000abb62b8f4aec77c94604839beadc55cdd30330ffc6/Seiraiyu/ryucad"
discussionCount: 0
---

# ryucad <sub>(竜 <i>ryū</i> — dragon)</sub>

**CAD for AI agents to drive.** Agents model through a CLI and a JSON-RPC session, and people watch, point and judge in a live viewer. Underneath is **ryukei**, a B-rep kernel written from scratch in Rust for large assemblies and identical results on every platform.

An agent works on a gearbox in the GIF above. Every step is a CLI command, and every model frame is `ryucad render`.

## Why ryucad

- **Agents model, people watch.** Every operation is a command or a JSON-RPC request with structured errors and stable codes.
- **A model is a folder of text files in Git.** Each feature is one JSON file, and ryucad's drivers diff and merge them by value.
- **References survive edits.** Faces and edges have stable names, so a rebuild never moves a reference to the wrong edge.
- **Built for scale and agreement.** ryukei keeps topology in flat arrays, runs in parallel, and gives bit-identical results on every OS and CPU.
- **Built because OCCT wasn't enough.** FreeCAD's kernel couldn't handle large assemblies, so ryukei is tested head to head against OCCT and NVIDIA's SMLib.
