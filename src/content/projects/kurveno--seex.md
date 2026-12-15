---
repo: "kurveno/seex"
name: "seex"
description: "Batch export LCSC components into formats usable in Altium Designer (AD), KiCad, and Cadence (OrCAD Capture / Allegro)."
originalDescription: "批量导出立创商城元件为Altium Designer（AD）、KiCad、Cadence（OrCAD Capture / Allegro）可用的格式。Batch export LCSC components from the command line into formats supported by Altium Designer (AD) , KiCad and Cadence（OrCAD Capture / Allegro."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kurveno/seex"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["altium", "altium-designer", "easyeda", "efram", "egui", "gui", "jlc", "kicad", "rust", "allegro"]
stars: 184
forks: 28
openIssues: 1
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-07-19T09:33:47Z"
lastCommitAt: "2026-12-15T10:02:36Z"
lastReleaseAt: "2026-12-14T15:50:21Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 33
maintainers: ["kurveno", "linHx54"]
openGraphImageUrl: "https://opengraph.githubassets.com/8db8981c750c0006a9fcf6244ce9bfa82e77270659f30eda823ad0376d14b3ad/kurveno/seex"
---

**SeEx** is a desktop tool for batch-exporting LCSC Mall components into formats usable in Altium Designer (AD), KiCad, and Cadence (OrCAD Capture / Allegro).

## ✨ Features

### KiCad

- Export `Symbol`, `Footprint`, and `3D` model formats usable in KiCad.
- Supports batch export as well as individual export.

### Altium Designer (AD)

- Export individual components as `schlib` and `pcblib` (`pcblib` already embeds the `step` model).
- Supports batch export.
- Supports exporting multiple components into the same `schlib` or `pcblib`, i.e., merged export.
