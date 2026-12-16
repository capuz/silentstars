---
repo: "pcrlnd/deew"
name: "deew"
description: "Dolby Encoding Engine Wrapper"
readmeQualityOk: true
url: "https://github.com/pcrlnd/deew"
homepage: "https://deew.app"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [63, 31]
topics: ["dolby", "ffmpeg", "dolby-encoding-engine", "audio", "audio-encoder", "audio-encoding", "dolby-audio", "encoding", "deew", "rust"]
stars: 303
forks: 26
openIssues: 0
closedIssues: 58
watchers: 13
contributors: 11
recentReleases: 2
createdAt: "2021-12-20T20:07:13Z"
lastCommitAt: "2026-12-16T16:23:41Z"
lastReleaseAt: "2026-12-14T19:12:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 43
maintainers: ["pcrlnd"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/440293657/1d2d5fe8-57a1-40f5-aad9-5388d6b4472d"
---

\
\
\

 • <a href="https://github.com/pcrlnd/deew/blob/main/README_hu.md">Magyar leírás</a></p>

## DDP encoding has never been so easy!

## Contents
- [Description](#description)
- [Installation, building, config](#installation-building-config)
- [Usage](#usage)
- [Examples](#examples)
- [Discussion and support](#discussion-and-support)
- [Donate](#donate)

# Description
- drives the command line tools of Dolby Encoding Engine 6.7 and creates the intermediate files in the background, giving you a proper tool
- encodes DD / DDP / DDP Atmos / TrueHD / TrueHD Atmos / AC4 / AC4 Atmos / AC4 IMS / AAC
- encodes Dolby Atmos masters / TrueHD Atmos / DTS:X / Auro-3D to DDP Atmos / TrueHD Atmos / AC4 Atmos / AC4 IMS using truehdd and harletty
- runs multiple encodes in parallel for batch encoding (see [config documentation](https://github.com/pcrlnd/deew/blob/main/docs/config.md))
- automatic sample rate conversion using ffmpeg's soxr resampler in case of an unsupported sample rate
- automatic channel swapping for 7.1 sources (DEE swaps Ls Rs with Lrs Rrs for some reason)
- automatically compensates for the delay of the encoders
- works even with video inputs, select the audio track with…
