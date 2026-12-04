---
repo: "OpenIPC/aviateur"
name: "aviateur"
description: "Cross-platform OpenIPC FPV ground station for Linux/Windows/macOS"
readmeQualityOk: true
url: "https://github.com/OpenIPC/aviateur"
homepage: "https://openipc.org"
language: "C++"
languages: ["C++", "C"]
languagePcts: [61, 35]
topics: ["fpv", "openipc", "aviateur", "openipc-fpv"]
stars: 73
forks: 28
openIssues: 0
closedIssues: 8
watchers: 5
contributors: 10
recentReleases: 0
createdAt: "2025-01-09T04:09:50Z"
lastCommitAt: "2026-12-04T04:36:49Z"
lastReleaseAt: "2026-01-10T12:26:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 55
maintainers: ["floppyhammer", "mxsrc", "Surfbee3"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f2f4d23525de3c1102e7684d9d1794519cd0f38602b7e6e172aee9995def91e/OpenIPC/aviateur"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/openipc"]
discussionCount: 1
---

# Aviateur

---

Aviateur is a high-performance, low-latency FPV ground station specifically designed for
the [OpenIPC](https://openipc.org/) ecosystem. It allows you to receive and display digital video streams from your
drone with minimal lag, supporting modern codecs and hardware acceleration.

## Features

- **Ultra-Low Latency**: Optimized for real-time FPV flight.
- **Cross-Platform**: Native support for Linux, Windows, and macOS.
- **Flight Recording**: Capture your flights in MP4.
- **Snapshots**: Save high-quality JPEG screenshots during flight.
- **Hardware Acceleration**: Utilizes GPU for efficient video decoding and rendering.
- **Audio Support**: Real-time audio streaming from the drone.
- **Telemetry & Stats**: Monitor bitrate and link quality in real-time.

## Quick Start

### Windows

1. Download [Zadig](https://zadig.akeo.ie/).
2. Select your adapter in Zadig (*Options* → *List All Devices*).
3. Install the **libusb** driver.
4. Run `aviateur.exe`.
   > **Note**: If the application fails to start, install the [Microsoft Visual C++ Redistributable](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist).
