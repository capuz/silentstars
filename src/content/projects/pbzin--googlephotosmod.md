---
repo: "pbzin/GooglePhotosMod"
name: "GooglePhotosMod"
description: "Mods and enhancements for the Google Photos app via LSPosed. This module adds useful features and technical fixes to improve the media management experience."
readmeQualityOk: true
url: "https://github.com/pbzin/GooglePhotosMod"
homepage: "https://github.com/pbzin/GooglePhotosMod"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-08-16T21:13:18Z"
lastCommitAt: "2026-12-19T16:46:39Z"
lastReleaseAt: "2026-12-19T16:47:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 23
maintainers: ["pbzin"]
openGraphImageUrl: "https://opengraph.githubassets.com/12ddf64dd52ec39f4452c2df80f92e8c22dac02c954913a167f2c4ee84dc395d/pbzin/GooglePhotosMod"
---

&nbsp;
  &nbsp;
  &nbsp;

# GooglePhotosMod

Mods and enhancements for the Google Photos app via LSPosed. This module adds useful features and technical fixes to improve the media management experience.

## Features (Hooks)

### 🎥 Real Filename Display
Displays the original video filename (e.g., `video_01.mp4`, `vacation.mkv`) directly on Google Photos album grids and the Recently Added section.
*   **How it works**: Uses `PhotoCellView.draw` in `AlbumActivity` and `SearchActivity` to load each media item's filename for quick identification without opening details.

### ⏳ Backup Optimization (Smart Hold)
Prevents the system from prematurely terminating Google Photos backup tasks while data transfer is still active.
*   **How it works**: Monitors network traffic for the app's UID and delays the `jobFinished` call in specific backup services if an upload is still in progress.

## Requirements

*   Android 8.0 (Oreo) or higher.
*   **LSPosed** environment configured and active.
*   Google Photos installed (`com.google.android.apps.photos`).
    *   **Compatible Google Photos version (tested)**: `8.4.0.1038368332` (album and Recently Added filename display tested).
