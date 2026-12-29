---
repo: "esphome-libs/micro-flac"
name: "micro-flac"
description: "Lightweight FLAC audio decoder/encoder library optimized for ESP32 embedded devices. Supports native FLAC and Ogg FLAC with streaming decode and automatic format detection."
readmeQualityOk: true
url: "https://github.com/esphome-libs/micro-flac"
language: "C++"
languages: ["C++"]
languagePcts: [78]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 7
recentReleases: 7
createdAt: "2026-03-14T00:00:12Z"
lastCommitAt: "2026-12-29T22:52:02Z"
lastReleaseAt: "2026-12-18T14:32:14Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 72
maintainers: ["kahrendt", "esphomebot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/867659577004d2baa44b471a8d1765fc613ac885b302dd4557d1c765ead309da/esphome-libs/micro-flac"
fundingLinks: ["CUSTOM:https://www.openhomefoundation.org"]
---

# microFLAC - Embedded FLAC Decoder and Encoder

A FLAC (Free Lossless Audio Codec) decoder and encoder optimized for ESP32 embedded devices. The decoder supports both native FLAC and Ogg FLAC containers with automatic format detection; the encoder produces native FLAC from 4-32 bit PCM in 1-8 channels. Designed as an ESP-IDF component with PSRAM support and assembly optimizations for ESP32, ESP32-S3 and ESP32-P4.

## Features

### Decoding

- **Native FLAC and Ogg FLAC**: Automatic container detection from first 4 bytes, plus native streams with no `fLaC` header (a multicast stream picked up mid-way)
- **Unified streaming API**: Single `decode()` method handles container detection, header parsing, and frame decoding
- **All FLAC bit depths**: 4-bit through 32-bit samples
- **CRC validation**: Optional frame integrity checking with CRC-8 (header) and CRC-16 (data)
- **PSRAM support**: Configurable memory placement with automatic fallback
- **Metadata extraction**: Album art, Vorbis comments, seektable, and more with configurable size limits
- **Xtensa optimizations**: LPC prediction with hardware multiply-accumulate on ESP32/ESP32-S3; C fallback on RISC-V chips (C3, C6, P4) and…
