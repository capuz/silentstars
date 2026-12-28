---
repo: "best-username/shepit"
name: "shepit"
description: "Local-first AI meeting recorder for macOS. Private transcription with Whisper, AI summaries, and no meeting bots."
readmeQualityOk: true
url: "https://github.com/best-username/shepit"
language: "Swift"
languages: ["Swift", "Shell", "Python"]
languagePcts: [48, 30, 21]
topics: ["call-recorder", "claude-code", "codex", "local-first", "macos", "meeting-notes", "privacy", "swift", "transcription", "whisper"]
stars: 8
forks: 1
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-12-08T14:51:04Z"
lastCommitAt: "2026-12-28T13:33:02Z"
lastReleaseAt: "2026-12-22T13:03:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 39
maintainers: ["best-username", "max-zag"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1488608951/7268395c-92c3-4150-8f56-e62acf070f67"
---

No bot joins the call, no cloud recorder, no new subscription.</p>

English · <a href="README.uk.md">українська</a></p>

*Shepit* ("whisper" in Ukrainian) notices a call in Zoom, Meet, Teams, Slack or Telegram and records
both sides: your microphone and the call audio, headphones included. Whisper transcribes it on the
Mac. The summary is written by the Claude Code or Codex you already have (or any OpenAI-compatible
API, a local one included): decisions, who does what, open questions, each with the time to listen
to it again.

| Record | Clean | Transcribe | Summarize |
| --- | --- | --- | --- |
| Starts by itself when a call app takes the microphone, stops when the call goes quiet. Menu bar or `call` in the terminal. | Removes the echo of your speakers from the microphone ([LocalVQE](https://github.com/localai-org/LocalVQE)), so you and the others are told apart. | Whisper large-v3 on the Mac, with your glossary of names and terms. `[hh:mm:ss] Me / Others`. | Fixes misheard names in the transcript, then writes `summary.md`. Without a writer the transcript is the result and nothing leaves the Mac. |
