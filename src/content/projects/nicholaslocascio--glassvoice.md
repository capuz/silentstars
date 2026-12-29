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
stars: 96
forks: 6
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T17:46:09Z"
lastCommitAt: "2026-12-29T18:01:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 18
maintainers: ["nicholaslocascio"]
openGraphImageUrl: "https://opengraph.githubassets.com/31bc01069e18227f791b11d1bd38773964a9c6541b83bf34e3902554e5c457a9/nicholaslocascio/glassvoice"
---

# Glassvoice

**A 3D anatomically accurate physical simulation of the human vocal tract controlled by muscles (`v44` Moving 3D PDE with passive orthogonal 8-channel Hadamard FDN warm studio-booth diffuse field (`BoothDiffuse`, `19–62 ms` prime delays, `1.65 kHz` acoustic-foam absorption, `RT60 ≈ 180 ms`, `-29 dB` wet-to-dry) blended with the 4-channel `BoothTail` and 14-tap `StudioBooth` early reflections; Kuhn (1977) anatomical head-radius Rayleigh spherical baffle scaling (`HeadAllom`, $f_{\text{baffle}} \propto c / 2\pi R_{\text{head}}$ from `FoldSize`) balancing female `120–250 Hz` fundamental vs `1–3 kHz` oral projection; sub-`F0` baffle-floor restoration (`SubLowFloor`) preserving `80–120 Hz` male baritone fundamental energy; Birkholz (2025) 50% transcutaneous neck/cheek soft-wall monopole acoustic radiation (`WallSound`) delivering genuine voiced-stop voice bars and chest warmth; anatomical `PCA`-abducted whisper acoustics (`WhisperAbduct`, strictly bit-exact `0%` on all modal speech, restoring crisp `F3/F4` whisper formants and suppressing spurious supraglottal buzz on abducted folds); Hirano (1974) / Chan–Titze (1999) smooth $C^1$ vocal-fold lamina propria shear histology…
