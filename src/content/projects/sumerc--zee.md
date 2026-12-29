---
repo: "sumerc/zee"
name: "zee"
description: "Voice transcription that stays out of your way. Runs fully on-device — local Parakeet and Whisper on Metal, no account, no API key, no network. Groq, OpenAI, Deepgram, Mistral and ElevenLabs optional. Push-to-talk, tap-to-toggle, or streaming. Pure Go. Sub-second fast."
readmeQualityOk: true
url: "https://github.com/sumerc/zee"
language: "Go"
languages: ["Go"]
languagePcts: [82]
stars: 24
forks: 2
openIssues: 4
closedIssues: 9
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-01-23T13:35:13Z"
lastCommitAt: "2026-12-29T11:28:16Z"
lastReleaseAt: "2026-05-25T19:48:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["sumerc"]
openGraphImageUrl: "https://opengraph.githubassets.com/0974738cbc2e8d7a95a80b3ba1a52837f9df7b9be392ffb1a5d4715a4c3c3b5d/sumerc/zee"
---

Voice transcription that stays out of your way.<br>
  Or use your own API key with one of five cloud providers<br>
  (Groq, OpenAI, Mistral, ElevenLabs or Deepgram).

## Inside Zee

      Choose Whisper to detect your language automatically.
      Clean up a Slack message or polish an email automatically.
      Try your shortcut and check what Zee heard.
      Hold <kbd>Option</kbd> + <kbd>Space</kbd> to speak. Release to paste.

## Highlights

- **Offline, on-device** — fully local on Apple Silicon, **no API key, no network**, from the first launch. Two Metal-accelerated engines: **Parakeet** for fast English, **Whisper** large-v3 turbo for **~99** languages with auto-detect.
- **Two recording modes** — hold the hotkey to talk, or tap once to start and again to stop.
- **Real-time streaming** — with a streaming model (Deepgram Nova-3), words appear and paste as you speak.
- **Sub-second fast** — under **~500 ms** from key release to clipboard, for most models, cloud ones included.
- **Auto-paste** — the transcript pastes into the focused window.
- **Post-processing** — optionally clean up or tighten each transcript before it pastes, with a profile per app.
