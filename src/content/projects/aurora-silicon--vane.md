---
repo: "aurora-silicon/vane"
name: "vane"
description: "Lean 4 compiler and safety verifier for the Apple Silicon Neural Engine (ANE) on Linux accel/ane"
readmeQualityOk: true
url: "https://github.com/aurora-silicon/vane"
language: "Lean"
languages: ["Lean"]
languagePcts: [89]
stars: 19
forks: 4
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-11-24T21:34:05Z"
lastCommitAt: "2026-12-21T14:39:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 40
maintainers: ["niteria", "kaczordodgers", "RyanTheTide"]
openGraphImageUrl: "https://opengraph.githubassets.com/73c2c2a97e010ca108a364a0bf27bb96172b49a9b98d9bc93620ab44c6738f04/aurora-silicon/vane"
---

A formally verified Lean 4 compiler and zero-dependency Linux runner for Apple Neural Engine (M4 / M5).

## Why Vane

In the age of AI slop, it is easy to ship a compiler that *looks* fast on one demo and quietly rots the moment you change a shape — silent numerical drift, wedged DMA queues, or unverified fallback paths hiding behind a flag.

**`vane` proves you don't have to pick between speed, reliability, and cutting-edge hardware:**

- **No bad results** — every op, bit-exact fusion, tiling, and schedule passes a single unbroken Lean 4 end-to-end proof (`compileOnnxBytes_e2e_sound`, zero `sorry`, standard axioms only) from raw static-shape FP16 &amp; quantized/palettized `.onnx` bytes to sealed `.hwx` bundles, tied byte-for-byte (`0 ULP`) to real M4 (`h16`) &amp; M5 (`h17`) silicon. If it cannot be proved, it fails closed at compile time.
- **No hangs** — `Vane.Verify` plus a frozen 5-module static safety verifier TCB (`Binary`, `TaskStream`, `Hwx`, `Register`, `Reach`) checks every bitfield, tile geometry, 2 MiB L2 SRAM footprint, DMA extent, and S1–S5 multi-task hazard before a single task ever touches `accel/ane`.
