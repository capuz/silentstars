---
repo: "sigildeveloper/satura-bridge"
name: "satura-bridge"
description: "Open-source Bluetooth Classic PAN to Wi-Fi Internet gateway for legacy mobile phones and Symbian devices."
readmeQualityOk: true
url: "https://github.com/sigildeveloper/satura-bridge"
language: "C"
languages: ["C"]
languagePcts: [94]
topics: ["bluetooth", "bluetooth-classic", "bluetooth-pan", "captive-portal", "embedded", "esp-idf", "esp32", "feature-phone", "internet-gateway", "iot"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-26T08:23:05Z"
lastCommitAt: "2026-12-19T16:50:36Z"
lastReleaseAt: "2026-09-04T19:25:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 13
maintainers: ["sigildeveloper"]
openGraphImageUrl: "https://opengraph.githubassets.com/81632b268ec83b799add54f27ac0ef39a8b0dd7501bf441f3483da74b017bb60/sigildeveloper/satura-bridge"
---

# Satura Bridge

**Bringing old phones back online.**

Satura Bridge is an open-source **Bluetooth Classic PAN → Wi-Fi Internet gateway** for legacy mobile phones, Symbian devices and other hardware that can use Bluetooth PAN but lacks a practical modern Internet connection.

It runs on an **ESP32**. The phone connects to the ESP32 over Bluetooth PAN, while the ESP32 connects to an existing Wi-Fi network and performs routing/NAT between the two networks.

> **Current transport:** Bluetooth Classic PAN/NAP downlink + Wi-Fi uplink.
>
> **Not implemented:** Bluetooth PPP, Ethernet, serial/IR and cellular modem transports.

---

## Why?

A surprising number of old phones still have usable browsers, mail clients, J2ME applications and Symbian software, but their original network infrastructure has disappeared or become inconvenient.

Satura Bridge provides a small local gateway:
