---
repo: "megabyte1024/bitoscope"
name: "bitoscope"
description: "Yet another app for logic analyzers"
readmeQualityOk: true
url: "https://github.com/megabyte1024/bitoscope"
language: "C++"
languages: ["C++"]
languagePcts: [94]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-21T20:05:42Z"
lastCommitAt: "2026-12-29T17:37:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 44
maintainers: ["megabyte1024"]
openGraphImageUrl: "https://opengraph.githubassets.com/cedaaf2abf0004f6cb8f6b27982e03c147929d7afd147a271c9dcbbca6c4285e/megabyte1024/bitoscope"
---

# Bitoscope

Bitoscope is an open-source logic analyzer application.

## Features

### Drivers and decoders isolated from the application

- A driver or decoder that crashes, hangs or leaks memory does not affect the application.
- Drivers and decoders can be installed and updated independently of the application; older and
  newer versions can work together.

### Speed

- Designed for sample data rates up to 5 Gbit/s (USB 3).
- GPU-accelerated GUI, for captures of a billion samples and more.

### Small RAM footprint

- Captures are compressed in memory: typical bus traffic needs about 20 times less RAM than raw
  samples, a quiet bus over 100 times less.

### Several logic analyzers in parallel

- Several devices at the same time, each in a tab of its own, up to 32 channels each.

### Cross-platform

- Linux and Windows; macOS is not supported yet.

### Protocol decoders

- Decoders are either native, with C ABI (built-in: I2C, SPI, UART), or Lua scripts run by
  LuaJIT (built-in: COBS, SPI NOR flash).
- Decoder chains: a decoder can decode another decoder's output.
