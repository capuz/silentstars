---
repo: "ecdye/macSubtitleOCR"
name: "macSubtitleOCR"
description: "Convert bitmap subtitles into SubRip format using the macOS Vision framework"
readmeQualityOk: true
url: "https://github.com/ecdye/macSubtitleOCR"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["macos", "ocr", "subtitles", "swift"]
stars: 43
forks: 9
openIssues: 3
closedIssues: 99
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2024-09-02T18:19:20Z"
lastCommitAt: "2026-12-01T21:37:46Z"
lastReleaseAt: "2026-12-01T12:57:05Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 89
undervaluedScore: 59
maintainers: ["ecdye", "dependabot[bot]", "timj"]
openGraphImageUrl: "https://opengraph.githubassets.com/2192a159584647adc57718c8018b8c3398f7775e29a34638dcd4cc52058cee09/ecdye/macSubtitleOCR"
discussionCount: 2
---

# macSubtitleOCR

## Overview

**macSubtitleOCR** converts bitmap subtitles into the SubRip subtitle format (SRT) using the macOS Vision framework to perform OCR.
Currently PGS and VobSub subtitles are supported.

For more details on OCR accuracy, refer to the [Accuracy](#accuracy) section below.

[Release](https://github.com/ecdye/macSubtitleOCR/releases/latest) and [Nightly](https://github.com/ecdye/macSubtitleOCR/releases/tag/nightly) builds are provided for `arm64`.
Unfortunately, GitHub Actions doesn't provide a runner I can build `x86_64` binaries on, sorry.
However, you should be able to compile for `x86_64` on you own machine by following the directions in the [Building the Project](#building-the-project) section below.

### Features

- Export raw JSON output from Vision for further analysis
- Save `.png` images of subtitles for manual correction of OCR output
- Optional support for FFmpeg in case of any issues with internal decoder
