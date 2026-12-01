---
repo: "sferlix/frankAllSkyCam"
name: "frankAllSkyCam"
description: "Open-source AllSky camera software for Raspberry Pi + Pi HQ Camera: automated capture, watermarking, day/night cloud & star detection, timelapses, startrails, and dew-heater control."
readmeQualityOk: true
url: "https://github.com/sferlix/frankAllSkyCam"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [68, 29]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2023-04-26T17:27:36Z"
lastCommitAt: "2026-12-01T21:50:23Z"
lastReleaseAt: "2026-09-06T21:48:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 77
maintainers: ["sferlix"]
openGraphImageUrl: "https://opengraph.githubassets.com/435442e1932119de55cf4f8aba18a29ab300c30183d3ba5d25f51564e88608dc/sferlix/frankAllSkyCam"
---

# frankAllSkyCam

Open-source AllSky camera software for a **Raspberry Pi + Pi HQ Camera** (or compatible libcamera sensor) with a fisheye lens. Point it at the sky, run it on a cron schedule, and it takes care of the rest:

- Captures a full-sky JPEG every minute or so, with exposure automatically driven by measured or estimated sky brightness (SQM), day or night.
- Watermarks each image with date/time, sun and moon rise/set times, moon phase, visible-planet icons, your own logo/compass, and any extra sensor data you want to show (weather station, temperature, humidity, ...).
- Estimates **cloud cover** and **star count** directly from the image, using different, purpose-built detection for daytime (blue-sky-vs-cloud color analysis) and nighttime (adaptive point-source detection that accounts for the Moon, trees/obstructions, and partial cloud). At night it **calibrates itself to your camera and sky** over the first weeks, with no action needed from you, to tell moonlit cloud from moonlit clear sky.
- Builds nightly **timelapses** (night-only and/or full 24h) and a **startrail** image, and can upload everything to your own website via FTP.
