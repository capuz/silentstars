---
repo: "pgrekovich/simstim"
name: "simstim"
description: "Local-first call transcription for macOS"
readmeQualityOk: true
url: "https://github.com/pgrekovich/simstim"
homepage: "https://simstim.tech/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [59, 38]
topics: ["local-first", "meeting-notes", "parakeet", "privacy", "rust", "transcription", "whisper", "macos-app", "privacy-first", "speach-to-text"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-14T15:33:17Z"
lastCommitAt: "2026-12-22T12:59:52Z"
lastReleaseAt: "2026-09-07T07:16:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 53
maintainers: ["pgrekovich", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1334325134/f8f2bbd6-fdee-4cb4-9954-a393aa48d6f2"
discussionCount: 0
---

A local call recorder for macOS. It transcribes on your Mac and writes<br>
  each call to a Markdown file you own.

Simstim records your microphone and system audio as two channels,
transcribes them with local speech models and saves the call as a Markdown
file, with the audio beside it if you keep it. There is no account, no
server and no telemetry. Summaries are optional and go through the AI you
already use, as text only.

## Install

```sh
brew install --cask pgrekovich/tap/simstim
```

Or [download the DMG](https://simstim.tech/download) and drag Simstim into
Applications. Releases are signed with a Developer ID and notarized by
Apple. The app checks GitHub for a newer release once a day and offers it
in a banner; updating is always your click.

On first launch:

1. Choose your notes folder and grant microphone and system-audio access.
2. Wait for the speech models, about **1.55 GB** for the default pair. You
   can record once the live model is ready.
3. Connect an AI assistant if you want summaries and open loops, then start
   a recording.

Recording starts only when you click. Let the other people know before you
record.
