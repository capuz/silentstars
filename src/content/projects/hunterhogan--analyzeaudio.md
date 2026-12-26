---
repo: "hunterhogan/analyzeAudio"
name: "analyzeAudio"
description: "Measure one or more aspects of one or more audio files through a standardized interface."
readmeQualityOk: true
url: "https://github.com/hunterhogan/analyzeAudio"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 5
forks: 0
openIssues: 2
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-09-21T05:08:07Z"
lastCommitAt: "2026-12-26T20:43:06Z"
lastReleaseAt: "2026-05-22T08:10:59Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 69
maintainers: ["hunterhogan", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/707ae4aac267f41e2699927a58b78e735e0f291df1d408c93bb12ccedcb8041f/hunterhogan/analyzeAudio"
fundingLinks: ["GITHUB:https://github.com/hunterhogan", "PATREON:https://patreon.com/integrated", "CUSTOM:https://www.paypal.me/hunterhogan", "CUSTOM:https://hunterthinks.com/support", "LIBERAPAY:https://liberapay.com/HunterHogan", "KO_FI:https://ko-fi.com/hunterhogan", "BUY_ME_A_COFFEE:https://buymeacoffee.com/hunterhogan", "THANKS_DEV:https://thanks.dev/u/gh/hunterhogan"]
---

# analyzeAudio

Measure one or more aspects of one or more audio files.

## Note well: FFmpeg & FFprobe binaries must be in PATH

Some options to [download FFmpeg and FFprobe](https://ffmpeg.org/download.html) at ffmpeg.org.

### Install FFmpeg on Google Colab

```python
from analyzeAudio.ffmpeg import verifyFFmpegColab
verifyFFmpegColab()
```

## What is in the package

`analyzeAudio` provides two user-facing kinds of audio analysis.

- Audio aspects measure one audio file.
- Audio contests compare two audio files, waveforms, tensors, or spectrograms.

The main user workflows are:
