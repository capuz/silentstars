---
repo: "eko/qc"
name: "qc"
description: "A video quality control and VMAF-related ladder optimizer CLI and library"
readmeQualityOk: true
url: "https://github.com/eko/qc"
homepage: "https://github.com/eko/qc"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["analysis", "ladder", "psnr", "quality", "video", "vmaf"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-09-24T19:55:16Z"
lastCommitAt: "2026-12-22T20:14:09Z"
lastReleaseAt: "2026-10-29T21:45:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 54
maintainers: ["eko"]
openGraphImageUrl: "https://opengraph.githubassets.com/5fea79b1fa4b6463902b8170932122157b7b8bf8cdf8a600398c5fb0a3312d84/eko/qc"
---

# qc - Video Quality Control

**Fast, statistically honest video quality analysis**: a Go library and a CLI
that take a video and give you technical metrics, a VMAF score and a
per-title adaptive streaming ladder (H.264, HEVC, AV1) as fast as the
reliability you ask for allows.

- **Technical analysis in seconds**: bitrate, peaks and GOP structure without
  decoding. Then one decode fanned out to SI/TI (ITU-T P.910), shot detection,
  black and frozen segments, letterbox/pillarbox, luma levels and camera
  motion (each shot static, pan, tilt, zoom, tracking or handheld, with a
  shake measure).
- **Audio QC at no extra wall time**: every audio track measured while the
  video decodes: loudness per ITU-R BS.1770-5 (integrated, range, true
  peak, EBU Tech 3341/3342 conformant, within 0.01 LU of ffmpeg's
  `ebur128`) against EBU R 128, ATSC A/85 or a streaming target; silence,
  muted channels, clipping, DC offset and phase problems
  ([audio](https://github.com/eko/qc/blob/HEAD/docs/audio.md)).
- **VMAF with a confidence interval**: short clips sampled across shots until
  the 95% interval is narrower than your target.
