---
repo: "ptai-eng/OpenSerial-Studio"
name: "OpenSerial-Studio"
description: "Browser hardware bench for Web Serial, Web Bluetooth, and MCP. Real-time telemetry, Radix-2 FFT, 2.4 GHz Wi-Fi/BLE RF lab, virtual peripheral shield, binary framebuffer, and ESP web flasher."
readmeQualityOk: true
url: "https://github.com/ptai-eng/OpenSerial-Studio"
homepage: "https://openserial-studio.pages.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["arduino", "embedded-systems", "esp32", "iot", "stm32", "telemetry", "web-serial", "dsp", "fft", "firmware-generator"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 9
createdAt: "2026-07-07T14:51:58Z"
lastCommitAt: "2026-12-29T13:40:09Z"
lastReleaseAt: "2026-11-11T07:17:01Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 78
undervaluedScore: 64
maintainers: ["hoangkimphattai", "ptai-eng"]
openGraphImageUrl: "https://opengraph.githubassets.com/a789e428b6613ef9716f1704b55218dc12a2bf5c5cf1dbcd0b535e2cd5c7d7ae/ptai-eng/OpenSerial-Studio"
---

## Overview

[OpenSerial Studio](https://openserial-studio.pages.dev/) is a Chromium web app for talking to microcontrollers during bench debugging. It plots live sensor streams, runs FFT and distortion checks, scans 2.4 GHz Wi-Fi and BLE channels, drives virtual UART peripherals, inspects raw pixel streams, and flashes ESP, MicroPython, and Arduino AVR boards over USB.

There are two ways to connect:

1. In browser-only mode, Web Serial opens local COM or tty ports directly from Chrome or Edge. You can flash supported boards and run BLE GATT benchmarks over Web Bluetooth with no local install.
2. In bridge mode, a local Node daemon (`ws://127.0.0.1:8765`) holds one physical serial port (or one of six built-in virtual MCU simulators) and shares it between the browser UI and MCP clients like Claude, Cursor, or Antigravity.
