---
repo: "cadmpeg/cadmpeg"
name: "cadmpeg"
description: "Convert all CAD formats"
readmeQualityOk: true
url: "https://github.com/cadmpeg/cadmpeg"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["brep", "cad", "nurbs"]
stars: 459
forks: 99
openIssues: 61
closedIssues: 318
watchers: 7
contributors: 48
recentReleases: 10
createdAt: "2026-07-10T12:27:25Z"
lastCommitAt: "2026-12-31T11:23:07Z"
lastReleaseAt: "2026-12-29T16:22:18Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 97
undervaluedScore: 28
maintainers: ["pcurve", "raykholo", "oursland"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b25a7d21924e64afab44eb5966a4fa0b7258d3376771af9a5f06389f9cde6a0/cadmpeg/cadmpeg"
---

# cadmpeg

cadmpeg is a compiler for CAD designs. It decodes and lowers SolidWorks, Fusion, CATIA, NX, Inventor, FreeCAD, and dozens of other formats through CADIR, an intermediate representation for geometry, sketches, parameters, feature trees, and assemblies.

Built clean-room in Rust ([LEGAL.md](https://github.com/cadmpeg/cadmpeg/blob/HEAD/LEGAL.md)), cadmpeg runs as a CLI or a library to convert designs across formats, inspect containers and feature timelines, measure parts, diff models, and edit parameters.

## Install

```sh
# macOS
brew install cadmpeg/tap/cadmpeg

# macOS and Linux
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/cadmpeg/cadmpeg/releases/latest/download/cadmpeg-installer.sh | sh

# Windows
powershell -ExecutionPolicy Bypass -c "irm https://github.com/cadmpeg/cadmpeg/releases/latest/download/cadmpeg-installer.ps1 | iex"

# Rust 1.89 or later
cargo install cadmpeg
```
