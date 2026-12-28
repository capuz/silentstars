---
repo: "nicholaslocascio/glassvoice"
name: "glassvoice"
description: "3D anatomically accurate physical human vocal tract controlled by muscles & a 3.5M-param (3.5 MB) neural motor network, running locally in WebAssembly"
readmeQualityOk: true
url: "https://github.com/nicholaslocascio/glassvoice"
homepage: "https://glassvoice.pages.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["biomechanics", "physical-modeling", "rust", "speech-synthesis", "text-to-speech", "webassembly"]
stars: 85
forks: 6
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T17:46:09Z"
lastCommitAt: "2026-12-28T16:15:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 12
maintainers: ["nicholaslocascio"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e5b0f639baf335aaf2fa2c4fce053b0c36ed9d9785950c2fa48e9ea9ca4f11d/nicholaslocascio/glassvoice"
---

# Glassvoice

**A 3D anatomically accurate physical simulation of the human vocal tract controlled by muscles (`v32` Moving 3D PDE with place-specific stop bursts, dual-constriction airflow, `ArticSpeed`-coupled velum/VOT agility, smooth mucosal return phase, and coupled ventricular false vocal folds), offering three 100% in-browser Rust + WebAssembly modes with native inline `/IPA/` pronunciation control:**
- **`Pure 3D v24` (default — 100% ZERO neural vocoder, ZERO neural audio post-filter; `9.7 MB` differentiable-physics motor cascade into `live-sim.wasm` `v32`):** **`12.6%` non-whisper WER / `4.19%` CER / `7.60%` unseen `xlsr53` `val32` PFER (within `0.37 pts` of the `7.23%` real-human floor!) / `16.86%` Official 247-word PhonBench PFER (`-14.3 pts` vs `v20-GRPO`!) / `11.95%` Brands/OOV PFER / `75.6%` unseen `xlsr53` Overrides (`79.1%` `lv60`)** — every 48 kHz sample emerges purely from the live 3D vocal-tract PDE!
- **`Pure 3D + Studio` (optional `4.5 MB` `v23c` complex-STFT residual sharpener):** adds optional studio spectral polish on top of live 48 kHz 3D physics.
