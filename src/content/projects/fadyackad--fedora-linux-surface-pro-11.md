---
repo: "FadyAckad/fedora-linux-surface-pro-11"
name: "fedora-linux-surface-pro-11"
description: "Fedora 45 live ISO for the Surface Pro 11 (Snapdragon X Elite, OLED, 5G): patched Fedora kernel, sensors, GPS, 5G"
readmeQualityOk: true
url: "https://github.com/FadyAckad/fedora-linux-surface-pro-11"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [74, 26]
topics: ["aarch64", "fedora", "linux", "linux-kernel", "live-iso", "snapdragon-x-elite", "surface-pro-11", "x1e80100"]
stars: 9
forks: 2
openIssues: 15
closedIssues: 3
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-09-18T18:22:27Z"
lastCommitAt: "2026-12-07T10:32:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 39
maintainers: ["FadyAckad", "Openanonwriter"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb0383231bef43c585fc0cc538ca84f8014d3474c38d52a6832577e893c78f35/FadyAckad/fedora-linux-surface-pro-11"
---

# Fedora Live ISO for Surface Pro 11 (Snapdragon X Elite, OLED, incl. the 5G SKU)

This repository builds a Fedora 45 installer for the Microsoft Surface Pro, 11th Edition with the OLED panel, the
Snapdragon X Elite tablet, including its 5G model. It is for owners of that tablet who want Fedora next to Windows.
The build also takes the LCD model with the Snapdragon X Plus X1P64100, which this project has no unit of; its
owners' reports are in [`docs/lcd.md`](https://github.com/FadyAckad/fedora-linux-surface-pro-11/blob/HEAD/docs/lcd.md). There is no ISO to download: the image contains firmware and
sensor files copied from your own Windows installation, so you build it yourself, on the Surface, in WSL. The build
downloads the kernel, the support package, the sensor libraries and the HDR library, built from this repository's
sources on Fedora's Copr service; a kernel revision of your own builds on the Surface in about an hour.
