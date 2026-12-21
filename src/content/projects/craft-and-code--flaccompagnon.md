---
repo: "craft-and-code/FlacCompagnon"
name: "FlacCompagnon"
description: "A Rust-powered cross-platform audio toolkit for analysing, verifying, organising and managing your music — from lossless authenticity to metadata, playback and conversion."
readmeQualityOk: true
url: "https://github.com/craft-and-code/FlacCompagnon"
homepage: "https://craft-and-code.github.io/FlacCompagnon/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [52, 26]
topics: ["dsd", "flac", "hires-audio", "lossless-audio", "mp3", "rust", "wav"]
stars: 19
forks: 2
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-07-17T18:42:25Z"
lastCommitAt: "2026-12-21T11:01:09Z"
lastReleaseAt: "2026-10-05T07:05:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 49
maintainers: ["sebred", "Szpieg0", "craft-and-code"]
openGraphImageUrl: "https://opengraph.githubassets.com/30e0c0589a4a46528af82fb3be63ed8ba8564d713f4654a2f3da99fc25462265/craft-and-code/FlacCompagnon"
---

# FlacCompagnon

**A cross-platform desktop tool that checks whether your "lossless" audio is actually lossless.**

[Press assets and approved logo](https://github.com/craft-and-code/FlacCompagnon/blob/HEAD/press/README.md).

> **Note**
>
> **Transcoding detection.** My sincere thanks to Olivier Derrien for agreeing to release his original MATLAB implementation of the transcoding detector as open source: [craft-and-code/lac-transcoded](https://github.com/craft-and-code/lac-transcoded). It has been fully reimplemented in Rust and integrated into FlacCompagnon. Calibration and differences from the reference method are being reviewed with Olivier. A transcoding result is statistical evidence, not proof of a file's origin.
>
> The **Upscaling** detector (shown as **Upscaled** in the app) still needs broader validation on real-world material. The **Upsampling** detector also needs further work and validation. Audio engineers with Rust experience are warmly invited to contribute; help testing the algorithms against well-documented source material would be especially valuable.
