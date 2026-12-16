---
repo: "pzfreo/partsong"
name: "partsong"
description: "Partsong: scan choral sheet music on your phone and play your own part (on-device OMR PWA)"
readmeQualityOk: true
url: "https://github.com/pzfreo/partsong"
homepage: "https://partsong.app"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [69]
stars: 5
forks: 1
openIssues: 3
closedIssues: 16
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-03T20:29:47Z"
lastCommitAt: "2026-12-16T14:44:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 59
maintainers: ["pzfreo"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5d2e5d61ceea41e580da6e45e3ed20ac5ce86f1e41b24a766c24334a3e42a3a/pzfreo/partsong"
---

# Partsong

A PWA for learning a choral part: photograph each page of a score, and the phone
reads the music, splits it into parts (Soprano/Alto/Tenor/Bass, plus e.g. a solo
line), and plays it back with your part loud and the others quiet.

Everything runs on the phone. There is no server.

**Use it:** https://partsong.app/ in any browser, or the
[Android app](https://play.google.com/store/apps/details?id=app.partsong).

## How it works

- **Recognition**: [homr](https://github.com/liebharc/homr) (optical music
  recognition), as ported to Rust in [homr-rs](https://github.com/pzfreo/homr-rs),
  runs as WebAssembly in a module Web Worker (`omr-worker.js`,
  `omr/partsong_omr.wasm`), so it works in every current browser, iPhone and
  Safari included. homr's segmentation and encoder models run on
  [onnxruntime-web](https://onnxruntime.ai) (WebGPU when available, else
  WASM), driven from the worker: segmentation on the page's tiles, then the
  encoder for each staff the reader asks for. homr's transformer decoder runs in
  homr-rs itself, from homr's own ONNX file, in a second instance of the module
  kept for the session.
