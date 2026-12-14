---
repo: "cozec/audio_diff"
name: "audio_diff"
description: "Diff audio files: find what was cut, added or replaced between two versions. Mel-spectrogram + LCS for clips, fingerprint anchors for hour-long recordings, Audacity labels."
readmeQualityOk: true
url: "https://github.com/cozec/audio_diff"
homepage: "https://audio-diff.vercel.app"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["audacity", "audio", "audio-fingerprinting", "lcs", "librosa", "mel-spectrogram", "python", "audio-diff"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-02-13T23:27:30Z"
lastCommitAt: "2026-12-14T19:54:47Z"
lastReleaseAt: "2026-12-14T06:12:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 69
maintainers: ["cozec"]
openGraphImageUrl: "https://opengraph.githubassets.com/f90a17f5a6ef9cd1d0d2a18c1c2d01a4b4024f4bb13fe80b236642e2c4b74e24/cozec/audio_diff"
---

# Audio Diff 

## Quick start

```bash
pip install audio-diff-lcs    # Python 3.10+

# short clips (seconds to a minute or two)
audio-diff original.wav edited.wav

# long recordings (up to hours): fingerprint anchors + LCS refinement
audio-diff-long original.wav edited.wav --plot diff.png
```

From a clone instead: `pip install -e .`. See [Long Recordings](#long-recordings-eg-a-2-hour-movie) for the long-file algorithm and [Audacity](#audacity) for showing the edits as labels in Audacity. The word demos (`create_demo_*.py`) also need `pip install "audio-diff-lcs[demos]"`. Licensed under MIT; run the tests with `pip install -e ".[test]" && pytest`.

An implementation of audio comparison using mel-spectrograms and the Longest Common Subsequence (LCS) algorithm, demonstrated through three modification cases.

## Algorithm Overview

### Core Components

1. **Feature Extraction**
   - Mel-spectrogram conversion
   - Parameters:
     - n_mels: 128 (frequency bins)
     - n_fft: 2048 (FFT size)
     - hop_length: 160 (frame shift, 10 ms)
     - win_length: 400 (frame size, 25 ms)
     - Sample rate: 16kHz
