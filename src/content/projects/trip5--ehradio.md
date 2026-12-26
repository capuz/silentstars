---
repo: "trip5/ehRadio"
name: "ehRadio"
description: "An ESP32-S3 Radio Project (user and builder-friendly)"
readmeQualityOk: true
url: "https://github.com/trip5/ehRadio"
homepage: "https://trip5.github.io/ehRadio/"
language: "C"
languages: ["C", "C++"]
languagePcts: [55, 34]
topics: ["esp32", "esp32-radio", "esp32-s3", "yoradio", "arduino", "radio", "radio-player", "platformio", "esp32s3", "internet-radio"]
stars: 44
forks: 9
openIssues: 2
closedIssues: 76
watchers: 5
contributors: 3
recentReleases: 9
createdAt: "2024-12-22T17:24:25Z"
lastCommitAt: "2026-12-26T20:37:26Z"
lastReleaseAt: "2026-12-26T20:10:50Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["trip5"]
openGraphImageUrl: "https://opengraph.githubassets.com/7eafe6814259905901d94c069e7f04b1e31995e96e38d1980c343f01a8827a0c/trip5/ehRadio"
discussionCount: 15
---

# ehRadio

***This documentation is the same on the [Github Page](https://trip5.github.io/ehRadio/), which may be easier to read.***

## Introduction

ehRadio runs on an ESP32-S3 to play Internet radio streams.

A radio may be built using an ESP32-S3, an audio decoder, a display, and some inputs.
ESP32-WROOM boards are possible but are untested. PSRAM is required so WROVER boards are not supported.
In some cases, like for the ES3C28P, no peripherals are even needed.

To develop, I prefer [VS Code](https://code.visualstudio.com/) but you may try other IDEs.
I compile using [Platformio](https://platformio.org/) but it may compile in Arduino IDE as well.
Some libraries may only be available from [Platformio Registry](https://registry.platformio.org/).

If you have zero desire to use VS Code but still want to build a radio, that's OK, too.
I would suggest you read the documentation a bit to make sure you get the right firmware for your radio.

ehRadio was forked from [ёRadio](https://github.com/e2002/yoradio/) / yoRadio v0.9.533 and would not exist without
the years of work e2002 put into it.  Read [A History of ESP Radios](#a-history-of-esp-radios) for more.

---
