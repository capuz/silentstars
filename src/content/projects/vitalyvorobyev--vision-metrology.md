---
repo: "VitalyVorobyev/vision-metrology"
name: "vision-metrology"
description: "Algorithms for computer vision metrology"
readmeQualityOk: true
url: "https://github.com/VitalyVorobyev/vision-metrology"
homepage: "https://vitalyvorobyev.github.io/vision-metrology/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [66, 20]
stars: 5
forks: 0
openIssues: 10
closedIssues: 18
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-02-08T11:07:43Z"
lastCommitAt: "2026-12-01T09:08:14Z"
lastReleaseAt: "2026-12-01T08:11:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 70
maintainers: ["VitalyVorobyev", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e0b1fd9649b42b6b6260b483e2bd359a94e2e8e11ffda9c057880f4b8cd3c95/VitalyVorobyev/vision-metrology"
---

# vision-metrology

High-precision image processing for industrial machine-vision metrology, in pure Rust with
Python bindings. Locate a part, measure it with subpixel calipers, fit primitives robustly,
and report the result in millimetres through a camera calibration.

No OpenCV, no FFI. Coordinates follow the **pixel-centre** convention: integer `i` means
coordinate `i as f32`.

*Real-image overlays rendered directly from `cargo run --release --example gen_showcase --all-features` — see [source attributions](https://github.com/VitalyVorobyev/vision-metrology/blob/HEAD/docs/assets/ATTRIBUTION.md).*

## What it does

```
undistort / rectify → locate the part → use its pose as a fixture → calipers
                    → robust fit with residuals → millimetres → pass / fail
```
