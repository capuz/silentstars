---
repo: "wangqww/CylinderSplat"
name: "CylinderSplat"
description: "Offical code for CYLINDERSPLAT: 3D GAUSSIAN SPLATTING WITH CYLINDRICAL TRIPLANES FOR PANORAMIC NOVEL VIEW SYNTHESIS (ICLR2026)"
readmeQualityOk: true
url: "https://github.com/wangqww/CylinderSplat"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 19
forks: 2
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-01T13:10:38Z"
lastCommitAt: "2026-12-20T09:35:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 26
maintainers: ["eacsai"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e3b15c7d8d142cb3b8f85351322b01177537947300884107b171daa6ec5260a/wangqww/CylinderSplat"
---

# CylinderSplat

**CylinderSplat** (ICLR 2026) is a feed-forward 3D Gaussian Splatting framework that turns one or two input equirectangular panoramas into 3D Gaussians and renders novel panoramas directly with an equirectangular rasteriser, combining per-pixel Gaussians (ResNet + multi-view attention with a UniK3D depth prior) and a cylindrical tri-plane volume branch.

**CylinderSplat+** (`OmniGaussianCylTriPlane`) upgrades this pipeline into a unified, single-stage **`512×1024`** architecture supporting both single-view (`V=1`) and two-view (`V=2`) inputs across indoor (MP3D / Replica / Residential) and outdoor/real-world (360Loc) scenes with **zero ground-truth depth supervision**. It pairs a 100 m contracted cylindrical thin-shell tri-plane (`ρ ∈ [0.5, 100.0]` m, fine thin-shell refinement, two-tier foreground/background Gaussians) with a sparse, ray-angle vMF-gated pixel residual branch (`β ∈ [10, 250]`), trained end-to-end via log-space UniK3D self-calibration and confidence-weighted depth regularisation.
