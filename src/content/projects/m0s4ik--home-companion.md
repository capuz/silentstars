---
repo: "m0s4ik/home-companion"
name: "home-companion"
description: "Lightweight voice companion for Home Assistant on old smart displays: on-device wake word and reflexes, an animated character, AirPlay music and screen mirroring."
readmeQualityOk: true
url: "https://github.com/m0s4ik/home-companion"
homepage: "https://m0s4ik.github.io/home-companion/"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["airplay", "debian", "home-assistant", "mcp", "rust", "slint", "smart-display", "thinksmart-view", "voice-assistant", "vosk"]
stars: 73
forks: 9
openIssues: 3
closedIssues: 5
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-07T16:24:52Z"
lastCommitAt: "2027-01-01T11:44:05Z"
lastReleaseAt: "2027-01-01T11:44:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 92
undervaluedScore: 39
maintainers: ["m0s4ik"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa1694a7a9f0a12a10f30482f9d72d24ea07f0ac953cb906a8e27caa79b55813/m0s4ik/home-companion"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/m0s4ik"]
discussionCount: 0
---

**home-companion** is a light voice companion with a face: **Alfred**, an elderly butler who hears "Okay Alfred" on the
device, answers aloud and keeps the timers, the music and the house at hand. The thinking is done by **the AI you
already set up in Home Assistant** (Google Gemini, OpenAI, Anthropic): no API key on the device, no cloud of ours.

## What it does

- **Talk to it.** The wake word is heard on the device; Home Assistant's voice pipeline does the rest, and the answer is
  spoken and written. "Okay Alfred" over an answer interrupts it.
- **Quick things, at once.** The time, timers, alarms, the volume, music, radio and sounds work with the Wi-Fi down.
- **[From room to room](https://github.com/m0s4ik/home-companion/blob/HEAD/docs/features.md#-from-room-to-room-the-intercom).** "Tell the kitchen dinner is ready" plays
  there in your own voice; "call the kitchen" rings there.
- **[The house, with a safety net](https://github.com/m0s4ik/home-companion/blob/HEAD/docs/features.md#-the-house-with-a-safety-net).** Lights act with an Undo, blinds ask
  first, locks, alarms, doors and gates are never moved by voice.
