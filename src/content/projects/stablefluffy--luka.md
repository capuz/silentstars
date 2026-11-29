---
repo: "StableFluffy/luka"
name: "luka"
description: "Live transcription and translation for everything your Mac hears."
readmeQualityOk: true
url: "https://github.com/StableFluffy/luka"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
topics: ["core-audio", "live-captions", "macos", "soniox", "speaker-diarization", "speech-to-text", "swift", "swiftui", "transcription", "translation"]
stars: 21
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-30T09:33:08Z"
lastCommitAt: "2026-11-29T12:24:04Z"
lastReleaseAt: "2026-11-06T09:05:46Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 44
maintainers: ["StableFluffy", "Kwabang"]
openGraphImageUrl: "https://opengraph.githubassets.com/5997b8bc08b0ee3b1bccd626cc482c6261b2e649c4810b3aa4f5ae48b825fb15/StableFluffy/luka"
---

Transcribes and translates calls, videos and meetings as they happen, and tells you who is talking.

---

## Install

Paste this into Terminal:

```sh
curl -fsSL https://raw.githubusercontent.com/StableFluffy/luka/main/install.sh | sh
```

It installs the latest release into Applications (or updates it there), checks that the app is signed and notarized, and opens it. The same command updates Luka later. Prefer a disk image? Download `Luka-<version>.dmg` from [Releases](https://github.com/StableFluffy/luka/blob/HEAD/../../releases) and drag **Luka** into **Applications**.

Then:

1. Paste a [Soniox API key](https://console.soniox.com) into the first window.
2. Press <kbd>⌃</kbd><kbd>⌥</kbd><kbd>N</kbd> and allow **System Audio Recording** when asked.

Requires macOS 15 or newer; Liquid Glass on macOS 26 and later. Soniox bills per audio hour ([pricing](https://soniox.com/pricing)).

## Captions

A glass strip that floats over any app, full-screen video included, and never takes focus.
It appears when Luka starts listening and fades out when you finish; <kbd>⌃</kbd><kbd>⌥</kbd><kbd>C</kbd> hides it anytime.
