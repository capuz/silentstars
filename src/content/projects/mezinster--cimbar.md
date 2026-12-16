---
repo: "mezinster/cimbar"
name: "cimbar"
description: "CimBar — Color Icon Matrix Barcode encoder/decoder (web app + Android scanner)"
readmeQualityOk: true
url: "https://github.com/mezinster/cimbar"
homepage: "https://nfcarchiver.com/cimbar"
language: "Dart"
languages: ["Dart", "JavaScript"]
languagePcts: [51, 38]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-02-19T23:07:36Z"
lastCommitAt: "2026-12-16T09:06:39Z"
lastReleaseAt: "2026-09-18T11:00:30Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 64
maintainers: ["evgeny-mezin-epam", "mezinster"]
openGraphImageUrl: "https://opengraph.githubassets.com/1078b4c211b5ac4dcb944af0e6ad5004bac8e1b54daaec7712e0ba2c148c80dd/mezinster/cimbar"
---

# CimBar — Color Icon Matrix Barcode

**English** · [Русский](https://github.com/mezinster/cimbar/blob/HEAD/README.ru.md)

CimBar encodes any file into an animated GIF where each frame is a grid of colored tile shapes, then decodes it back.

Try it now at **https://nfcarchiver.com/cimbar/**

This repo contains:

- **`web-app/`** — A phone-first web app that sends and receives CimBar barcodes in the browser. Everything runs client-side — no server, no install, no data leaves your machine.
- **`app/`** — A Flutter app for Android and iOS that sends (full-screen barcode or shared GIF) and receives (live camera scanning, a photo, or GIF import).
