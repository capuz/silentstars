---
repo: "JonasCz/MarvinCapture"
name: "MarvinCapture"
description: "An open-source user-space driver & application for DV and analog video capture using Pinnacle MovieBox USB \"Marvin\" devices (MovieBox 500-USB, 510-USB, 700-USB, 710-USB & MovieBox Classic)"
readmeQualityOk: true
url: "https://github.com/JonasCz/MarvinCapture"
language: "C"
languages: ["C"]
languagePcts: [68]
topics: ["dv-video", "pinnacle", "video", "video-capture"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-09-22T17:56:51Z"
lastCommitAt: "2026-12-20T14:56:38Z"
lastReleaseAt: "2026-12-14T21:24:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 58
maintainers: ["JonasCz"]
openGraphImageUrl: "https://opengraph.githubassets.com/799e94f4bfe239bd8d99c963c8fb2bb29f926a99b5890ff8bb4ccb5fb8ba5789/JonasCz/MarvinCapture"
---

## Background

DV video from tape is increasingly hard to capture (ingest) on modern systems, on Windows 10 it still works, but all the existing hardware / driver / software combinations make it quite a buggy and frustrating experience. MacOS 26 has dropped support for FireWire entirely.

This is an attempt to fix that, by writing a new, modern, cross platform integrated driver and user-space capture application, targeting Pinnacle's MovieBox series of USB capture devices which feature a FireWire input for DV, in addition to analog.

These devices implement a lossless DV-to-USB bridge, i.e. the box **does not** perform any kind of compression or conversion. The DV data you get is what was sent by the camera. Performance is very reliable, the devices do not have any data loss or audio desync issues (test methodology below).

These are no longer made, although they are still available on second-hand markets, usually for reasonable prices (30-50€).

Pinnacle's driver internally calls these "Marvin", hence the naming.
