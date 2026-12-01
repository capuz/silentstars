---
repo: "kiletw/SpineViewerWPF"
name: "SpineViewerWPF"
description: "a tool can view spine files with different version and export gif or png file."
readmeQualityOk: true
url: "https://github.com/kiletw/SpineViewerWPF"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["spine", "wpf"]
stars: 224
forks: 31
openIssues: 18
closedIssues: 30
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2018-01-02T07:05:18Z"
lastCommitAt: "2026-12-01T21:44:46Z"
lastReleaseAt: "2021-09-22T02:10:57Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 87
undervaluedScore: 33
maintainers: ["kiletw"]
openGraphImageUrl: "https://opengraph.githubassets.com/5be91979af8c97b9bd33fb58769017db4f568debecdd19a1820e080c18b0228c/kiletw/SpineViewerWPF"
---

# SpineViewerWPF

SpineViewerWPF v3 is a Windows/.NET 8 viewer for Spine assets exported by
multiple historical Runtime versions.

[繁體中文](https://github.com/kiletw/SpineViewerWPF/blob/HEAD/README_zhTW.md)

## Features

- Detects and loads Spine exports from `2.1.08` through `4.3` using isolated
  Runtime adapters.
- Uses an OpenTK GPU viewport for normal RGBA playback and falls back to the
  CPU renderer when GPU initialization or rendering is unavailable.
- Keeps deterministic CPU rendering for screenshots, channel inspection, CLI
  output, and PNG sequence export.
- Opens JSON or binary skeletons by dialog or drag-and-drop, discovers atlas
  dependencies, and allows manual atlas recovery.
- Provides animation/skin selection, playback and preview FPS controls,
  pan/zoom/fit, multiple scene layers, Dark/Light themes, and renderer metrics.
- Shows setup pose for assets without animations; skins, layers, sidecar save,
  screenshots, and one-frame static export remain available.
- Remembers animation/skin per canonical asset path within the current workspace
  session; explicit sidecar selections take precedence.
