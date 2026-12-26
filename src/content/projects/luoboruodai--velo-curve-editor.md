---
repo: "luoboruodai/velo-curve-editor"
name: "velo-curve-editor"
description: "Velo — local-first curve editors for After Effects (CEP) and TouchDesigner (native COMP). Bezier multi-anchor, Elastic & Bounce physics sparse keyframes, EaseCopy, 4-language UI, offline installers. AE 曲线编辑器与原生 TD 曲线组件。"
readmeQualityOk: true
url: "https://github.com/luoboruodai/velo-curve-editor"
homepage: "https://github.com/luoboruodai/velo-curve-editor/releases/latest"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [43, 43]
topics: ["animation", "bezier", "curve-editor", "macos", "motion-graphics", "python", "touchdesigner", "windows", "easing", "touchdesigner-plugin"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-10-21T04:23:16Z"
lastCommitAt: "2026-12-26T20:37:45Z"
lastReleaseAt: "2026-11-06T10:00:11Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 28
maintainers: ["luoboruodai"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b0b5e26fb967d0162c572a0e92f48579a17cf86eaba2a231613653df7566de8/luoboruodai/velo-curve-editor"
---

---

Velo is a curve editor for motion designers who want real control over timing. In **After Effects** it runs as a local CEP panel with Bezier, Elastic and Bounce models, multi-anchor editing, true derivative speed view, reusable presets and EaseCopy. In **TouchDesigner** it ships as a separate native COMP with the same curve model and a live 257-sample CHOP output.

## Showcase

## What's new in v1.3.0

- **Physics sparse keyframes** — Elastic and Bounce curves can be written to After Effects as sparse, editable keyframes placed at the motion's meaningful turning points instead of dense uniform samples, keeping timelines lighter and easier to retime.
- **After Effects backend hardening** — writes account for time-stretched and time-reversed layers, clamp output to a property's minimum and maximum values where After Effects defines them, and guard spatial tangents and Orientation properties against unsupported writes.
- **Clear Baked** — remove baked keys from a selected range in a single undoable action when you want to return to clean, hand-placed keyframes.
