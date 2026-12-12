---
repo: "michalsiman/aprs-kiss-app"
name: "aprs-kiss-app"
description: "APRS & Packet – APRS station and packet radio terminal for a KISS TNC: Linux, Windows, macOS, Android, iOS. Works with the VGC VR-N76 / BTECH UV-PRO over Bluetooth and tunes their frequency; Quansheng F4HWN, Direwolf, any KISS TNC"
readmeQualityOk: true
url: "https://github.com/michalsiman/aprs-kiss-app"
homepage: "https://aprs.ok1sim.cz/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["aprs", "ax25", "flet", "ham-radio", "kiss-tnc", "packet-radio", "quansheng", "amateur-radio", "android", "bluetooth-le"]
stars: 10
forks: 4
openIssues: 5
closedIssues: 19
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-17T12:43:50Z"
lastCommitAt: "2026-12-12T18:47:06Z"
lastReleaseAt: "2026-11-22T15:12:03Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 63
maintainers: ["michalsiman", "mckeehan", "Russell-KV4S"]
openGraphImageUrl: "https://opengraph.githubassets.com/60e7f022b8e1b9e6bb2d151386b635f4f83a8bbbd20b260ffbcb838c1f7e2e01/michalsiman/aprs-kiss-app"
---

# APRS & Packet – standalone app

**English** · [Česky](https://github.com/michalsiman/aprs-kiss-app/blob/HEAD/README.cs.md)

An APRS station and packet radio terminal for a radio with a **KISS TNC**, as a normal application for
computers and **Android phones** – no Home Assistant, no web server. It is the standalone sibling of the
[APRS & Packet Home Assistant integration](https://github.com/michalsiman/aprs-kiss-ha) and shares
its radio core.

Made for the Quansheng UV-K1/UV-K5 V3 with the [F4HWN firmware](https://github.com/armel/uv-k1-k5v3-firmware-custom)
and its [KISS TNC app](https://github.com/armel/uv-k1-k5v3-firmware-custom/wiki/App-KISS-TNC), but any KISS TNC works
(Direwolf, a hardware TNC, the radio's USB serial port, or the KISS TCP bridge from the integration).
Verified also with the **VGC VR-N76** and **AnyTone UV890** handhelds.

> **📻 VGC VR-N76 (and its twins BTECH UV-PRO, Radioddity GA-5WB):** tried on the air over Bluetooth with the
> radio's built-in KISS TNC – no cable, no extra TNC. **New in 1.4: the app tunes the radio** – type a
> frequency in *Settings › TNC connection* and tap *Tune* (firmware 0.7.11 or newer).
