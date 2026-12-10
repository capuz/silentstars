---
repo: "Velotic-Field/ThingworxBarcodeScannerWidget"
name: "ThingworxBarcodeScannerWidget"
description: "Client-side barcode scanner widget for Thingworx."
readmeQualityOk: true
url: "https://github.com/Velotic-Field/ThingworxBarcodeScannerWidget"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [48, 45]
topics: ["barcode-scanner", "thingworx-warehouse", "thingworx-widget"]
stars: 6
forks: 3
openIssues: 2
closedIssues: 1
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2019-05-29T05:20:03Z"
lastCommitAt: "2026-12-10T18:46:40Z"
lastReleaseAt: "2021-08-12T06:04:59Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 67
undervaluedScore: 37
maintainers: ["abalousek"]
openGraphImageUrl: "https://opengraph.githubassets.com/7031a6cabc1d192920e9a73cf5704a0954f7a4f1319c5aaa6cbd18bde5d35ada/Velotic-Field/ThingworxBarcodeScannerWidget"
---

# Barcode reader widget

This repository contains a Thingworx widget allowing reading of barcodes within the browser. Both file inputs, as well as modern webcam grabbing is supported.
The underlying technology behind this widget is [QuaggaJS2](https://github.com/ericblade/quagga2).
QuaggaJS is a barcode-scanner entirely written in JavaScript supporting real- time localization and decoding of various types of barcodes such as *EAN*, *CODE 128*, *CODE 39*, *EAN 8*, *UPC-A*, *UPC-C*, *I2of5*, *2of5*, *CODE 93* and *CODABAR*. The library is also capable of using _getUserMedia_ to get direct access to the user’s camera stream. Although the code relies on heavy image-processing even recent smartphones are capable of locating and decoding barcodes in real-time.
