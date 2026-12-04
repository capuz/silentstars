---
repo: "mblakley/soccer-cam"
name: "soccer-cam"
description: "Finds EmpireTech/Dahua cameras connected to your network, downloads recordings, and combines them.  Used for automating and processing soccer game videos."
readmeQualityOk: true
url: "https://github.com/mblakley/soccer-cam"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 9
forks: 2
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-07T00:46:16Z"
lastCommitAt: "2026-12-04T04:43:26Z"
lastReleaseAt: "2026-03-22T22:11:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 59
maintainers: ["mblakley"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/853581112/e93e0187-7b87-407a-b8b9-122698d17842"
discussionCount: 0
---

# soccer-cam

Automated recording, processing, and uploading of soccer game videos from IP cameras. Set it up once, and soccer-cam handles the rest -- downloading recordings from your camera, combining clips, trimming to game time, and uploading to YouTube.

## How It Works

```
Camera records game to SD card
        |
   CameraPoller --- discovers new files, groups by timestamp
        |
  DownloadProcessor --- downloads .dav/.mp4 files from camera
        |
   VideoProcessor --- combines clips into one MP4, trims to game time
        |                    |
   NTFY notifications    TeamSnap/PlayMetrics schedule lookup
   (asks you when the     (auto-populates team names and game info)
    game started/ended)
        |
  UploadProcessor --- uploads finished video to YouTube
```

The pipeline is fully automatic after initial setup. It recovers from crashes, retries failed downloads, and waits patiently for your input via push notifications.
