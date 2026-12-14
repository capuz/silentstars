---
repo: "JorenSix/Olaf"
name: "Olaf"
description: "Olaf: Overly Lightweight Acoustic Fingerprinting is a portable acoustic fingerprinting system."
readmeQualityOk: true
url: "https://github.com/JorenSix/Olaf"
language: "C"
languages: ["C", "Zig"]
languagePcts: [48, 29]
topics: ["music-information-retrieval", "audio-fingerprinting", "acoustic-fingerprinting", "wasm", "esp32"]
stars: 430
forks: 48
openIssues: 1
closedIssues: 51
watchers: 10
contributors: 9
recentReleases: 4
createdAt: "2020-08-22T20:32:13Z"
lastCommitAt: "2026-12-14T09:51:51Z"
lastReleaseAt: "2026-09-26T14:50:34Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 40
maintainers: ["JorenSix"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6090d8c1e9bac569cf2a6d2a1d2fe8d122ffa26f50d6a4650246f6a3789559d/JorenSix/Olaf"
---

# OLAF - Overly Lightweight Acoustic Fingerprinting

 [](https://joss.theoj.org/papers/f5b4572fd51939c2ab8363e561bdb2b7)

Olaf identifies recordings from short audio excerpts. The same portable C core runs on desktops, microcontrollers and in browsers.

[Get started](https://github.com/JorenSix/Olaf/blob/HEAD/docs/source/getting-started.md) · [Guides](https://github.com/JorenSix/Olaf/blob/HEAD/docs/README.md) · [Try the browser demos](https://jorensix.github.io/Olaf/) · [C API](https://jorensix.github.io/Olaf/doxygen/)

## Why Olaf?

- **Large collections** — The default FFT triplets use fast fixed-offset matching at the original tempo and pitch.
- **Modified recordings** — Opt in to the Gabor-based `robust` preset for speed, tempo or pitch changes. See [measurements and trade-offs](https://github.com/JorenSix/Olaf/blob/HEAD/docs/source/olaf-v4.md).
- **Small devices** — Use a compiled fingerprint index on ESP32 or run the matcher locally in WebAssembly.

## How it works

Olaf finds peaks in a spectrogram, combines them into fingerprints and looks up matching hashes. Consistent matches identify the recording and locate the excerpt.
