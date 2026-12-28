---
repo: "purmarili/lossless-studio"
name: "lossless-studio"
description: "Windows app to merge videos losslessly (FFmpeg stream copy) + CapCut-style editor: timeline, smart-cut trimming, text, PiP, transitions, music, offline auto captions. HDR/4K/iPhone-friendly."
readmeQualityOk: true
url: "https://github.com/purmarili/lossless-studio"
language: "Python"
languages: ["Python", "C", "Dart"]
languagePcts: [34, 29, 22]
topics: ["ffmpeg", "hdr", "iphone", "lossless", "pyside6", "video-editor", "video-merger", "windows"]
stars: 8
forks: 1
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-11-16T11:51:10Z"
lastCommitAt: "2026-12-28T13:33:15Z"
lastReleaseAt: "2026-12-08T12:13:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 44
maintainers: ["purmarili"]
openGraphImageUrl: "https://opengraph.githubassets.com/78cabaa740a087ce90eaf6a8e9850277fd699ca0bf8660ebf69ac3a2a8ed0da2/purmarili/lossless-studio"
---

# Lossless Studio

A Windows desktop app that joins a folder of video recordings into one file **without re-encoding**: it uses FFmpeg stream copy (`-c copy`), so the result keeps the original resolution, frame rate, codecs, bit depth and audio quality.

It is also a CapCut-style editor with:

- a timeline
- trimming and splitting
- text, picture-in-picture, transitions and effects
- music, voice-over and offline auto captions

Anything you don't touch is still copied bit-exact; only the frames you change are re-encoded.

A list of everything the Windows, Android and iPhone apps can do, what is missing and what is planned: [FEATURES.md](https://github.com/purmarili/lossless-studio/blob/HEAD/FEATURES.md).

## Download

**[⬇ Download for Windows (64-bit)](https://github.com/purmarili/lossless-studio/releases/latest/download/LosslessStudio-win64.zip)**. You can also see all versions on the [Releases page](https://github.com/purmarili/lossless-studio/releases).
