---
repo: "Krissz55555/SIGVERN-RF"
name: "SIGVERN-RF"
description: "SIGVERN RF (formerly OpenRF Platform) — Open-source ESP32-S3 RF gateway with dual CC1101 radios, 433/868 MHz support, protocol decoding, bidirectional RAW learning, MQTT and Home Assistant integration."
readmeQualityOk: true
url: "https://github.com/Krissz55555/SIGVERN-RF"
language: "C++"
languages: ["C++"]
languagePcts: [68]
topics: ["433mhz", "868mhz", "cc1101", "esp32-s3", "home-assistant", "home-automation", "mqqt", "open-source", "rf-gateway"]
stars: 66
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-07-21T18:09:02Z"
lastCommitAt: "2026-12-22T08:55:55Z"
lastReleaseAt: "2026-09-30T06:04:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 31
maintainers: ["github-actions[bot]", "Krissz55555", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f91188b75230a9f563ac1a6f35934d906959e992bc18d90276e20874ef3a642f/Krissz55555/SIGVERN-RF"
---

# SIGVERN RF

**Open-source RF gateway and signal-analysis platform for ESP32-S3, dual CC1101 radios, and local Home Assistant integration.**

**Current release: v2.0.0-beta.3**

Previously OpenRF Platform. v2.0.0-beta.3 introduces the SIGVERN RF identity and MQTT/HA migration while preserving the proven V2 RF engine. Read [REBRAND_MIGRATION.md](https://github.com/Krissz55555/SIGVERN-RF/blob/HEAD/REBRAND_MIGRATION.md) before upgrading.

> SIGVERN RF v2.0.0-beta.2 goes beyond the ESP32-S3 migration delivered in beta.1. It establishes the RF capture, normalization, protocol-decision, diagnostics, and learned-signal infrastructure needed for the future **Deep Analyzer**.

The Deep Analyzer aims to make unknown remotes easier to capture, compare, understand, and integrate into local automations. Fully automatic protocol recognition and integration are **not yet implemented**. This beta provides the underlying radio engine and learning workflow on which those capabilities can be built.

A major practical addition is **bidirectional RAW operation**: saved RAW signals can be transmitted from Home Assistant, while learned unknown RAW remotes can trigger Home Assistant automations.
