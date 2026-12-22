---
repo: "ozkanerbatuhan/whisperkey"
name: "whisperkey"
description: "Hold a key, talk, and the text lands in whatever window you are in. Local, offline Whisper dictation for Windows."
readmeQualityOk: true
url: "https://github.com/ozkanerbatuhan/whisperkey"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["dictation", "faster-whisper", "local-first", "offline", "push-to-talk", "python", "speech-to-text", "voice-typing", "whisper", "windows"]
stars: 5
forks: 41
openIssues: 26
closedIssues: 93
watchers: 1
contributors: 40
recentReleases: 1
createdAt: "2026-09-06T16:34:22Z"
lastCommitAt: "2026-12-22T20:25:20Z"
lastReleaseAt: "2026-12-20T16:31:21Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 70
maintainers: ["AAD0098", "ozkanerbatuhan", "Roronoa1331"]
openGraphImageUrl: "https://opengraph.githubassets.com/7423c321ea6aec0bbfcbbff74fe5df273318d3a2dda8c86723acfed3c270a88b/ozkanerbatuhan/whisperkey"
---

# whisperkey

**Hold a key, talk, and the text lands in whatever window you are in.**
**Tap another, and it reads text back to you.**

Local, offline, free. No account, no API key, nothing leaves the machine.

---

Dictation tools usually want a subscription, a network round trip, or both.
whisperkey is a tray application that runs [faster-whisper](https://github.com/SYSTRAN/faster-whisper)
on your own GPU: hold F9, speak, let go, and the transcript is pasted into the
focused window — editor, terminal, browser, chat, anything that takes text.

It handles code-switching. A sentence that mixes two languages, with English
technical terms dropped into it, is what the default prompt is tuned for.

It also works the other way round: a key reads a text file aloud with a local
[Piper](https://github.com/OHF-Voice/piper1-gpl) voice — for example the last
answer of an AI assistant — with chapters, seeking and live speed control in
the same overlay. See [Read aloud](#read-aloud).
