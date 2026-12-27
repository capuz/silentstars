---
repo: "rohan-prasen/audioreconstruction"
name: "audioreconstruction"
description: "MP3 to FLAC conversion with AI-powered audio restoration."
readmeQualityOk: true
url: "https://github.com/rohan-prasen/audioreconstruction"
homepage: "https://audioreconstruction.dev"
language: "TypeScript"
languages: ["TypeScript", "Rust", "Python"]
languagePcts: [39, 23, 21]
topics: ["audio", "flac", "mp3", "deep-learning", "audio-enhancement", "audio-restoration", "python", "rust"]
stars: 38
forks: 1
openIssues: 1
closedIssues: 91
watchers: 1
contributors: 6
recentReleases: 3
createdAt: "2025-09-08T12:30:59Z"
lastCommitAt: "2026-12-27T15:42:26Z"
lastReleaseAt: "2026-12-25T08:37:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 65
maintainers: ["rohan-prasen", "dependabot[bot]", "imgbot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1052699774/27a268f9-0063-414f-8f22-f02ada746a89"
discussionCount: 0
---

# audioreconstruction

**Give your old MP3s a second listen.**

Pick a track you haven’t played in years. `audioreconstruction` uses a trained model to estimate detail lost during MP3 compression and saves the result as FLAC, ready to compare with the copy you know.

Try it for free in your browser or run it locally from the command line.

**[Try in your browser](https://app.audioreconstruction.dev)** · **[Run locally with the CLI](#quick-start-cli)**

**Input:** MP3 (128 / 256 / 320 kbps) &nbsp;|&nbsp; **Output:** FLAC &nbsp;|&nbsp; **Audio:** stereo, 44.1 kHz

> FLAC is just the container. A bigger file is not recovered quality — the
> model *estimates* detail MP3 discarded; it cannot get the original back.
> The benchmark below shows exactly where that estimate helps and where it
> doesn't.

## Hear it first

12-second excerpts from the benchmark tracks below: 128 kbps MP3 in,
reconstruction out, gain-matched to the original level for a fair listen.
