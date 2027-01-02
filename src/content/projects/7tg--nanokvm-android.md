---
repo: "7tg/nanokvm-android"
name: "nanokvm-android"
description: "Control a PC through its Sipeed NanoKVM from Android: power, reset, status, KVM screen, widgets. LAN + Tailscale auto-discovery."
readmeQualityOk: true
url: "https://github.com/7tg/nanokvm-android"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [88]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-30T07:37:12Z"
lastCommitAt: "2027-01-02T10:43:49Z"
lastReleaseAt: "2027-01-02T10:45:03Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 35
maintainers: ["7tg"]
openGraphImageUrl: "https://opengraph.githubassets.com/55f984541f7a85bfa52a5803c15cb1756c43af775cbb27686a7224e2e66a8af6/7tg/nanokvm-android"
---

# NanoKVM for Android

Control a PC through its [Sipeed NanoKVM](https://github.com/sipeed/NanoKVM) from your phone or tablet, at home or
remotely over Tailscale: see whether it's on, press power or reset, force it off, and open the KVM screen. It also
switches TP-Link Tapo smart plugs, such as the ones powering your monitor and speakers.

## Features
- **Power:** tap the big button for a short power press, which also wakes the PC. Dots run around it while
  the PC is on. Reset and Force off (an 8 s hold) have their own buttons and ask first.
- **Sleep detection:** most motherboards blink the power LED while the PC sleeps. The app samples the LED over
  ~2 s and shows **SLEEP** with a blinking red dot; tap the button to wake it.
- **Status:** on/off/sleep from the power LED, HDMI signal, latency, last state change, NanoKVM version.
- **Finds the NanoKVM itself:** scans your Wi-Fi for it on first launch, and learns its Tailscale address after
  login. When the LAN address stops answering it falls back to Tailscale, and rescans if the address changed.
- **KVM screen:** the NanoKVM web UI, already logged in.
