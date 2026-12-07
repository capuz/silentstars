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
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 9
createdAt: "2026-07-07T14:51:58Z"
lastCommitAt: "2026-12-07T14:01:33Z"
lastReleaseAt: "2026-11-11T07:17:01Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 66
undervaluedScore: 50
maintainers: ["khongphaiphattai", "ptai-eng"]
openGraphImageUrl: "https://opengraph.githubassets.com/a789e428b6613ef9716f1704b55218dc12a2bf5c5cf1dbcd0b535e2cd5c7d7ae/ptai-eng/OpenSerial-Studio"
---

## Overview

[OpenSerial Studio](https://openserial-studio.pages.dev/) is a Chromium web console for debugging microcontrollers. From a single browser tab you can plot sensor waveforms, compute FFT distortion metrics, scan 2.4 GHz Wi-Fi and BLE links, test firmware against virtual peripherals over UART, inspect binary pixel streams, and flash ESP, MicroPython, and Arduino AVR boards directly over USB.

You can run it in two ways:

1. Direct browser mode uses Web Serial to open local COM or tty ports, flash supported boards, and benchmark BLE GATT peripherals over Web Bluetooth with nothing installed locally.
2. Bridge daemon mode runs a local Node service (`ws://127.0.0.1:8765`) that shares one physical serial port (or six built-in virtual MCU simulators) between the web UI and AI coding clients such as Claude, Cursor, or Antigravity over the Model Context Protocol (MCP).
