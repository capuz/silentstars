---
repo: "UnifiedTechs/pi-screen-to-unifi-protect"
name: "pi-screen-to-unifi-protect"
description: "Stream a Raspberry Pi desktop to UniFi Protect over ONVIF, with an optional full-screen browser kiosk."
readmeQualityOk: true
url: "https://github.com/UnifiedTechs/pi-screen-to-unifi-protect"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [52, 48]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-17T21:45:51Z"
lastCommitAt: "2026-12-18T15:04:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 18
maintainers: ["UnifiedTechs"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9b401b7bfcf90c473c8e36ce64ba37bbb974cb1154368036a6522ca9ced3011/UnifiedTechs/pi-screen-to-unifi-protect"
---

# Stream a Raspberry Pi desktop to UniFi Protect

A Raspberry Pi can send its own desktop to UniFi Protect as a third-party ONVIF camera. `wf-recorder` captures the active Wayland display, FFmpeg publishes H.264 over RTSP, and go2rtc advertises the streams over ONVIF. An HDMI capture device is unnecessary.

We tested this with a Raspberry Pi 4 Model B, 64-bit Raspberry Pi OS with the labwc Wayland desktop, go2rtc 1.11.0, UniFi Protect 7.4.118, and a Protect Viewport running 1.4.34. This configuration provides a 720p main stream and a 360p low-quality stream for multiview. We verified live view, recording playback, and a seven-tile Viewport layout.

## Before you start

You’ll need a Raspberry Pi that supports 64-bit Raspberry Pi OS, a microSD card, a monitor or TV connected to the Pi, and access to your UniFi Protect console. We tested on a Raspberry Pi 4.
