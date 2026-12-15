---
repo: "LyoSU/cally"
name: "cally"
description: "Pixel call recorder for stock Android via Shizuku — no root, no unlocked bootloader. Dual-track VOICE_UPLINK+DOWNLINK with 5-step fallback ladder. Material 3 Expressive UI. Privacy-first: zero telemetry, opt-in cloud transcription with self-hosted endpoint support."
readmeQualityOk: true
url: "https://github.com/LyoSU/cally"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
stars: 46
forks: 11
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 4
recentReleases: 3
createdAt: "2026-04-27T15:18:49Z"
lastCommitAt: "2026-12-15T10:02:14Z"
lastReleaseAt: "2026-12-15T10:02:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 36
maintainers: ["LyoSU", "elphamale", "Claydoesnotplay"]
openGraphImageUrl: "https://opengraph.githubassets.com/749ed116c69e482cddf97d897b2427e654f76fbc1b260b0df46169277d24d220/LyoSU/cally"
---

# cally

Call recorder for stock **Pixel 6+** and other modern Android phones. **No root, no unlocked bootloader** — it runs through [Shizuku](https://github.com/rushiranpise/Shizuku-Next/releases).

## Why

Since Android 10, ordinary apps can't open the `VOICE_CALL` / `VOICE_UPLINK` / `VOICE_DOWNLINK` audio sources, so third-party recorders only hear your side of the call. Pixel's built-in recorder is region-locked, and the remaining workarounds need root or record a lopsided mono mix from the mic.

cally records both sides as separate, clean tracks on an unmodified phone.

## Features

- Automatic recording of SIM calls (VoIP calls are skipped — their audio never reaches the modem)
- Two tracks per call (you / other party), AAC in M4A or WAV
- Manual voice-memo mode
- Playback with waveform, seek, MediaSession and Bluetooth media keys
- Stereo export for sharing
- Optional cloud transcription with speaker separation — bring your own key for any OpenAI-compatible endpoint, including a self-hosted one
- Material 3 Expressive UI, English and Ukrainian
