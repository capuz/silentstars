---
repo: "Jovian-Dsouza/esp32-wake-pc"
name: "esp32-wake-pc"
description: "Wake and unlock a sleeping MacBook from your phone using an ESP32-C3 as a Bluetooth keyboard"
readmeQualityOk: true
url: "https://github.com/Jovian-Dsouza/esp32-wake-pc"
language: "TypeScript"
languages: ["TypeScript", "C++"]
languagePcts: [66, 20]
topics: ["bluetooth-hid", "bun", "esp32", "macos", "tailscale"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-16T14:07:23Z"
lastCommitAt: "2026-12-16T16:20:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 23
maintainers: ["Jovian-Dsouza"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b46dfb0e3f6f743e6cd370fff7312c334057aac54dc2343807e36097f816dd2/Jovian-Dsouza/esp32-wake-pc"
---

# esp32-wake-pc

> Wake and unlock a sleeping MacBook from your phone, using a $5 ESP32 pretending to be a Bluetooth keyboard.

A sleeping Mac can't be woken over the network without Wake-on-LAN (which MacBooks on battery or Wi-Fi mostly don't support). But it *will* wake when a Bluetooth keyboard sends a keypress. So this project puts a tiny keyboard in the loop: you tap **Wake Mac** on a web page, and an ESP32-C3 taps Shift, types your login password, and (optionally) opens Terminal and runs `caffeinate` so the Mac stays awake for the next hour or so.

## Contents
[How it works](#how-it-works) · [What you need](#what-you-need) · [Setup](#setup) · [Using it](#using-it) · [Configuration](#configuration) · [Security](#security-model) · [Development](#development) · [Troubleshooting](#troubleshooting)
