---
repo: "stephenbuildsstuff/spectral"
name: "spectral"
description: "A radio and wireless toolkit for the ClockworkPi uConsole: receive, decode, transmit, Bluetooth and Wi-Fi in one D-pad app."
readmeQualityOk: true
url: "https://github.com/stephenbuildsstuff/spectral"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["bluetooth-low-energy", "clockworkpi", "ham-radio", "kali-linux", "lora", "meshcore", "meshtastic", "python", "raspberry-pi", "rtl-sdr"]
stars: 8
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-09T05:21:47Z"
lastCommitAt: "2026-12-12T18:42:01Z"
lastReleaseAt: "2026-12-12T18:44:44Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 69
undervaluedScore: 14
maintainers: ["stephenbuildsstuff"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1489421496/c854abee-c2fa-4177-aa48-be7eaa7704a0"
fundingLinks: ["GITHUB:https://github.com/stephenbuildsstuff"]
discussionCount: 0
---

# Spectral

Spectral is a radio and wireless toolkit for the ClockworkPi uConsole. It runs on the uConsole's own screen as one
full-screen app driven by the D-pad, and brings together receiving, decoding, transmitting, Bluetooth and Wi-Fi tools
that otherwise live in a PortaPack, a Flipper Zero and a dozen desktop programs.

It is a Python page server (`share/radio_hub.py`) on `127.0.0.1:8090` and a single page (`share/index.html`),
with small helpers for the parts that need root. The page server listens on the kit only. Web Access
(`bin/digi-phone-web`) serves the same app over HTTPS to a phone or laptop on the adapters you choose, and only while
it is open in Settings; the rest of the time that port answers with an "off" page. The receiver's remote control and
sound stream are off until you turn them on.
