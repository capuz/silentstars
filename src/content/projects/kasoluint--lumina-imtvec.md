---
repo: "KasoluINT/Lumina-IMTVec"
name: "Lumina-IMTVec"
description: "Lumina-IMTVec: illustration to dual-layer planar vector SVG engine for Lumina 3D layer-stack printing"
originalDescription: "Lumina-IMTVec: illustration to dual-layer planar vector SVG engine for Lumina 3D layer-stack printing"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KasoluINT/Lumina-IMTVec"
language: "Python"
languages: ["Python"]
languagePcts: [74]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-22T01:35:20Z"
lastCommitAt: "2026-12-12T16:27:46Z"
lastReleaseAt: "2026-12-08T14:39:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 44
maintainers: ["KasoluINT"]
openGraphImageUrl: "https://opengraph.githubassets.com/d67acfb8665ad280dde25c45f66ead97f74d1778f35c0696f611df2e77612189/KasoluINT/Lumina-IMTVec"
---

# Lumina-IMTVec · Subpixel-Vec (v3.1.0)

**Lumina-IMTVec v3.1.0** (sub-project: `Lumina-Subpixel-Vec`) is a **subpixel shared-boundary planar vectorization engine** designed for anime illustrations, flat-color character art, and deep adaptation to **Lumina Layer Studio (3D multicolor relief/light-transmitting sheets)**.

v3.1.0 upgrades to a **V5 two-stage line-skeleton neural network (`line_boundary_v5.onnx` + `line_refiner_v5_stage2.onnx`) + a lightweight adaptive meta-parameter ONNX predictor (`meta_param_predictor.onnx`, `1.37 KB`) + Real-CUGAN patina-repair preprocessing**. By default it outputs **pure flat-color gradient banding, flat shared-boundary SVG with zero top-level `<g>`**, balancing seamless browser display with Lumina Studio's native fast conversion.

---
