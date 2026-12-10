---
repo: "JoulesSpace/acoustic-drone-detection"
name: "acoustic-drone-detection"
description: "A Rust DSP and machine-learning toolbox for detecting drones from sound."
readmeQualityOk: true
url: "https://github.com/JoulesSpace/acoustic-drone-detection"
homepage: "https://ghloc.vercel.app/JoulesSpace/acoustic-drone-detection"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["audio-processing", "docker", "drone", "drone-detection", "edge-ai", "embedded-systems", "rust", "signal-processing"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-01T17:56:33Z"
lastCommitAt: "2026-12-10T18:45:56Z"
lastReleaseAt: "2026-06-02T00:52:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 14
maintainers: ["JoulesSpace"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b4795c82c03627f62011cae65fd3ac693edbda5b3b695a892850811820e5fce/JoulesSpace/acoustic-drone-detection"
---

# Acoustic Drone Detection

**A Rust DSP and machine-learning toolbox for detecting drones from sound.** A
shared `no_std` signal-processing backbone feeds many task heads - detection,
direction-of-arrival, type and vendor ID, blade-pass / RPM, range, and source
separation - each benchmarked head-to-head on real data and ready to lower onto
esp32-class edge hardware. Built with an emphasis on **honest evaluation**:
leakage-proof, cross-dataset, and hard-negative tests over the optimistic
in-distribution numbers most of the field reports.

**State of the project:** detection works. We benchmarked a range of detection
algorithms and models across hardware tiers and bundled everything into an
extensible Rust crate toolbox, driven from a CLI and lowerable onto esp32-S3 or
other edge hardware. Heads for drone situational attributes (`distance`,
`elevation`, `speed`) and hardware attributes (`type`, `vendor`, `rotor_count`,
`drone_health`, `drone_weight`) are wired in and ready to be performance-tuned
and extended.

**Notable mention** worth checking out: [batear-io/batear](https://github.com/batear-io/batear) for simple drone detection on esp32-S3+mic.
