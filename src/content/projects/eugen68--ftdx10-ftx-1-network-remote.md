---
repo: "Eugen68/FTDX10_FTX-1_Network_Remote"
name: "FTDX10_FTX-1_Network_Remote"
description: "Wi-Fi-based remote listening and FT8 decoding for the Yaesu FTX-1, running on ESP32-S3 (listen-only; cannot transmit)."
readmeQualityOk: true
url: "https://github.com/Eugen68/FTDX10_FTX-1_Network_Remote"
homepage: "https://esp32"
language: "C"
languages: ["C", "JavaScript"]
languagePcts: [48, 32]
topics: ["ftdx10", "ftx-1", "ham", "ham-radio", "remote", "esp32-s3", "esp32s3"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-22T13:59:59Z"
lastCommitAt: "2026-12-06T12:26:39Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["Eugen68", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e928b1f4380c269bd3a3c462f5dfc65558bb1105fdc01a9dd55cee0244494f16/Eugen68/FTDX10_FTX-1_Network_Remote"
---

| Supported Targets | ESP32-S3 |
| ----------------- | -------- |

# FTDX10 / FTX-1 Network Remote

*Built for hams by a lazy ham*

Propagation never sits still, and sometimes you just can't stop wondering what the bands are doing right now. Is 20 m open? Is that station still coming through?
You'd like to know, but getting up and walking to the shack, let alone settling in front of the radio, feels like too much effort.

This is built for exactly those moments. The rig stays where it is. From anywhere in the house, a PC or Mac with a browser is all you need to change frequency and mode, listen to the receive audio, read the S-meter, and even watch FT8 decodes scroll by.
Do it from the sofa, or next to your after-dinner coffee. For the gloriously lazy ham, it is the right tool.

The firmware starts in receive-only mode. Remote push-to-talk is available on the FTX-1 and FTDX10 after it is enabled in the serial menu. See [Transmit](#transmit).
