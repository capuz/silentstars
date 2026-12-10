---
repo: "holifo/raspberry-downlink"
name: "raspberry-downlink"
description: "Free, open-source weather-satellite ground station for Raspberry Pi: METEOR-M2 3 and M2 4 LRPT with SatDump live decoding, daily maps, time-lapses and a 9-language web panel. Extras: the ISS (SSTV, APRS, voice) and 23 amateur satellites (SSTV, APRS, SSDV, FM). RTL-SDR, Airspy, HackRF, SDRplay, MiriSDR. By SV5QNF."
readmeQualityOk: true
url: "https://github.com/holifo/raspberry-downlink"
language: "PHP"
languages: ["PHP"]
languagePcts: [41]
topics: ["ground-station", "ham-radio", "lrpt", "meteor-m2", "raspberry-pi", "rtl-sdr", "satdump", "satellite-tracking", "sdr", "weather-satellite"]
stars: 11
forks: 3
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T08:58:50Z"
lastCommitAt: "2026-12-10T15:56:41Z"
lastReleaseAt: "2026-11-16T10:17:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 58
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/93b48e5c5fa8686473b2c843508597d5f23af76f5887a90e7ebce204f8532725/holifo/raspberry-downlink"
---

METEOR-M2 3 and M2 4 pictures (LRPT, 137.9 MHz), and as extras a geostationary weather satellite, the ISS and 23 amateur satellites.<br>
  Free and open source. Raspberry Pi OS Bookworm or Trixie, 64-bit.

---

## Contents

- [What it receives](#what-it-receives) · [What is new](#what-is-new) · [Install](#install) · [Quick start](#quick-start)
- [Features](#features) · [Supported receivers](#supported-receivers) · [Update](#update) · [Re-processing a pass](#re-processing-a-pass)
- [Files and paths](#files-and-paths) · [Documentation](#documentation) · [Licence](#licence) · [Credits](#credits)

## What it receives

Raspberry-Downlink is built on [raspberry-noaa-v2](https://github.com/jekhokie/raspberry-noaa-v2) and
reworked for METEOR LRPT, decoding with **SatDump 1.2.3**. The Meteors come first; the amateur
satellites are **extras**, recorded between Meteor passes (or at the same time on a second RTL-SDR).
