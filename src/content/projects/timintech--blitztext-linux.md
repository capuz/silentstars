---
repo: "TimInTech/blitztext-linux"
name: "blitztext-linux"
description: "Standalone Linux port of Blitztext for speech-to-text workflows, AI-assisted rewriting, global hotkeys, tray usage, and clipboard/auto-paste integration."
readmeQualityOk: true
url: "https://github.com/TimInTech/blitztext-linux"
homepage: "https://timintech.github.io/blitztext-linux/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["dictation", "speech-to-text", "transcription", "voice-typing", "whisper", "kde-plasma", "linux", "openai-whisper", "pyqt6", "desktop-app"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-16T22:36:45Z"
lastCommitAt: "2026-12-20T09:33:57Z"
lastReleaseAt: "2026-10-17T22:12:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 55
maintainers: ["TimInTech", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1271668766/11936c64-1be9-4a6e-8718-aa667dbfc1b8"
discussionCount: 0
---

> **Important**
>
> **Standalone Linux port:** This repository contains exclusively the Linux port of Blitztext – a standalone Python 3/PyQt6 implementation developed on **KDE Plasma with Wayland** and also verified natively on **Ubuntu 26.04 GNOME with Wayland**. For the original macOS version, please visit the [official main repository](https://github.com/cmagnussen/blitztext-app).

---

## Purpose

Blitztext Linux is a hotkey-driven voice assistant that turns speech into text and pastes it directly into whatever application has focus. Transcription runs locally via Whisper by default; an LLM step is optional and only used when you explicitly pick one of the AI workflows (rephrase, tone filter, emoji enrichment) or the Compose window. Everything is designed to stay on your machine unless you deliberately opt into a cloud provider (OpenAI, OpenRouter, or a custom OpenAI-compatible endpoint) for LLM or Cloud TTS features.

---
