---
repo: "canonical/vcr"
name: "vcr"
description: "Virtual Course Recorder"
readmeQualityOk: true
url: "https://github.com/canonical/vcr"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
stars: 7
forks: 3
openIssues: 12
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 1
createdAt: "2026-06-26T13:49:14Z"
lastCommitAt: "2026-12-15T10:03:51Z"
lastReleaseAt: "2026-12-14T11:23:26Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 45
maintainers: ["ugol", "Convez", "daveahern-canonical"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a3bc053c26dfb4de15bcd2344a0c99a03ab5d199191df7d979199a0c81e7cdf/canonical/vcr"
---

# VCR — Video Course Recorder

VCR turns training courses into code. Each slide, terminal demo, browser walkthrough,
and narration is expressed as source files. Courses are updated with a git patch —
no re-recording needed.

Built on [Slidev](https://sli.dev) and bundled as a single snap with:
- **[VHS](https://github.com/charmbracelet/vhs)** — terminal GIF recordings
- **[Playwright](https://playwright.dev/)** — browser session recordings
- **[FFmpeg](https://ffmpeg.org/)** — video conversion
- **[Piper](https://github.com/rhasspy/piper)** — local text-to-speech (bundled)
- **[Kokoro](https://github.com/canonical/kokoro-snap)** — optional higher-quality local text-to-speech, from the separate `kokoro` inference snap

## Quick Start

The first VCR release is available on the Snap Store's `latest/edge` channel. Other
channels may not have a release yet; check `snap info video-course-recorder` for
current availability. Install the edge release with:

```bash
sudo snap install video-course-recorder --edge
video-course-recorder --help
```

The snap declares the `vcr` command alias. If it is not available (for example,
a locally installed `--dangerous` build), create it with:
