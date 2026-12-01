---
repo: "metal3d/fyne-streamer"
name: "fyne-streamer"
description: "Gstreamer widgets for Fyne (audio, video)"
readmeQualityOk: true
url: "https://github.com/metal3d/fyne-streamer"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 29
forks: 5
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-10-18T09:41:43Z"
lastCommitAt: "2026-12-01T21:45:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 37
maintainers: ["metal3d"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ecb8f21c926ef87485703d8f3413e325e0f6c8606bf11943c117d4f21622b92/metal3d/fyne-streamer"
fundingLinks: ["GITHUB:https://github.com/metal3d", "LIBERAPAY:https://liberapay.com/metal3d"]
discussionCount: 1
---

# Gstreamer with Fyne - Audio/Video Widget

Fyne-Streamer offers you a number of widgets that will enable you to display videos or manipulate sound with your applications developed with [Fyne](https://fyne.io).

Fyne-Streamer uses Gstreamer, a cross-platform, high-performance and easy-to-use framework. It offers a large variety of filters, effects, decoders and encoders.

For the moment, Fyne-Streamer doesn't provide an Audio widget (but it will soon), although the video widget plays video sound correctly.

## Installation

Fyne-Streamer talks to GStreamer through
[gst-purego](https://gitlab.com/metal3d/gst-purego), which opens the libraries at
run time. **No GStreamer development files are needed**: no headers, no
`.pc` files, no `gstreamer-devel` package. The runtime has to be installed, and
the binding reports a missing library through `gst.Available()` instead of
crashing.

What you need:

- Go 1.25 or later;
- Fyne 2.8 (pulled by `go get`) and its own build prerequisites;
- the GStreamer runtime, plus the plugins your pipelines use.
