---
repo: "pfrankov/whisper-server"
name: "whisper-server"
description: "macOS menu bar app providing a local HTTP server compatible with the OpenAI Whisper API for fast and private audio transcription."
readmeQualityOk: true
url: "https://github.com/pfrankov/whisper-server"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [70, 20]
topics: ["http-server", "macos", "openai", "privacy", "speech-to-text", "transcription", "whisper", "whisper-api", "whisper-cpp"]
stars: 58
forks: 4
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2025-04-03T19:51:32Z"
lastCommitAt: "2026-12-12T18:53:54Z"
lastReleaseAt: "2026-10-25T10:28:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 49
maintainers: ["pfrankov", "m0rg0t"]
openGraphImageUrl: "https://opengraph.githubassets.com/038f081bb7eb30fa29930aaaf2f5811cfb2f4f640ad0228c4a30583ac5dd6aa6/pfrankov/whisper-server"
---

# WhisperServer

Run the OpenAI-compatible transcription API as a macOS menu bar app or as a
[command-line program on Linux and macOS](#command-line-server-on-linux-and-macos).
The console build runs without a desktop session and can also transcribe an audio file directly.

The menu bar shows the server status and lets you choose a default transcription model.
See the [latest release](https://github.com/pfrankov/whisper-server/releases/latest) for a video walkthrough of what changed.

## Command-line server on Linux and macOS

Download the [macOS arm64](https://github.com/pfrankov/whisper-server/releases/download/3.1.0/whisper-server-macos-arm64.tar.gz)
or [Ubuntu 26.04 x86-64](https://github.com/pfrankov/whisper-server/releases/download/3.1.0/whisper-server-linux-x86_64.tar.gz)
archive. Follow the [installation guide](https://github.com/pfrankov/whisper-server/blob/HEAD/docs/cli-install.md) for runtime requirements.
After extracting the archive, try `./whisper-server transcribe jfk.wav --offline --language en`
or `./whisper-server serve` in its directory.
