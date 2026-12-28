---
repo: "thinksmart-systems/cadio"
name: "cadio"
description: "3D CAD for people and agents. Model visually or in Rust, verify geometry with the CADIO CLI and review changes in Git. Open-source, pure Rust B-Rep and NURBS kernel."
readmeQualityOk: true
url: "https://github.com/thinksmart-systems/cadio"
homepage: "https://usecad.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["brep", "cad", "mcp", "nurbs", "parametric-cad", "rust", "step", "wgpu", "nsh"]
stars: 53
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-09T08:27:20Z"
lastCommitAt: "2026-12-28T07:58:33Z"
lastReleaseAt: "2026-12-14T13:18:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 33
maintainers: ["realmorrisliu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1489599474/124e50a6-04eb-4ce0-960e-dbfc0cd8081e"
---

[Try the model](https://usecad.io/#try) · [Watch the film · 0:25](https://usecad.io/film) · [Install](#install) · [Quick start](#quick-start) · [Desktop setup](https://github.com/thinksmart-systems/cadio/blob/HEAD/docs/native-desktop.md) · [Press kit](https://github.com/thinksmart-systems/cadio/blob/HEAD/docs/brand/)

**CADIO is an open-source 3D CAD system built in Rust.** Model a part in the desktop app or define it in Rust. An agent can edit the design source, rebuild the part with the CADIO CLI and run tests. You can review the change in Git.

## One part. Three ways in.

A 22 mm motor pilot won't fit a 21 mm bore. To leave 0.20 mm of clearance on each side, the bore needs to be 22.4 mm. What happens when the motor changes?

Replace the fixed diameter with a rule in the [Rust design](https://github.com/thinksmart-systems/cadio/blob/HEAD/website/film/src/lib.rs).

```rust
let clearance = 0.20;
let bore = pilot + 2.0 * clearance;
```
