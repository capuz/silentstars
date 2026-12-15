---
repo: "gabrimatic/local-whisper"
name: "local-whisper"
description: "Offline-first voice dictation, transcription, cleanup, and text-to-speech for macOS, iOS, and Android."
readmeQualityOk: true
url: "https://github.com/gabrimatic/local-whisper"
homepage: "https://gabrimatic.github.io/local-whisper/"
language: "Python"
languages: ["Python", "Swift", "Dart"]
languagePcts: [49, 26, 22]
topics: ["macos", "menu-bar", "offline", "privacy", "python", "speech-to-text", "swift", "transcription", "apple-silicon", "kokoro"]
stars: 38
forks: 11
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-21T10:35:54Z"
lastCommitAt: "2026-12-15T16:58:25Z"
lastReleaseAt: "2026-05-17T10:29:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 60
maintainers: ["gabrimatic", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e93c3fd6418a8d2de679d78da3b9e5921cf424fdd75db07db0b43b3555964462/gabrimatic/local-whisper"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/gabrimatic"]
---

# Local Whisper

Local Whisper is a local-first speech-to-text app and dictation service for macOS, iOS, and Android. You use it where you already type: press a shortcut on macOS, speak, and get cleaned text copied or pasted. By default, your audio is transcribed on your own device.

On mobile, Local Whisper is both the recorder app and the keyboard. Record in the app, keep model packs and history on the phone, then use the keyboard to bring punctuation and Local Whisper actions into other text fields. Model-pack downloads can be stopped and resumed, and every file is checked against its checksum before a pack is marked ready.

iPhone transcribes on the device with WhisperKit Large v3 Turbo (Core ML) or Apple's SpeechTranscriber on supported iOS 26 devices. Android records local WAV audio and transcribes on the device through `sherpa_onnx` with Parakeet-TDT 0.6B, or Qwen3-ASR 0.6B for broader language coverage. Both can also use a remote server you set up; there is no automatic fallback to one.
