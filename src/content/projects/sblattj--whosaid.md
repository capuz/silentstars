---
repo: "sblattj/whosaid"
name: "whosaid"
description: "Local Whisper transcription + speaker diarization for Apple Silicon — who said what, fully offline and on-device"
readmeQualityOk: true
url: "https://github.com/sblattj/whosaid"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["apple-silicon", "diarization", "macos", "mlx", "privacy", "speaker-diarization", "speech-to-text", "transcription", "whisper", "meeting-transcription"]
stars: 11
forks: 5
openIssues: 2
closedIssues: 115
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-07-22T03:24:05Z"
lastCommitAt: "2026-12-10T18:31:06Z"
lastReleaseAt: "2026-09-25T02:24:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["sblattj"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1308336302/0ba6c4c0-4e22-4d27-820e-61f0eb738226"
---

# whosaid

Local, speaker-attributed transcription for Apple Silicon — who said what, on your Mac, nothing
leaves the machine.

**whosaid** pairs **Whisper** speech-to-text with **speaker diarization** to turn a meeting,
interview, call, or podcast recording into a transcript that says *who spoke when* — running fully
**offline and on-device** on an Apple Silicon Mac, with no cloud service, no API keys, and no Hugging
Face token. Think of it as `whisper` + speaker labels + voice-based speaker recognition, in one
command.

**Example output** (`meeting.speakers.txt`):

```text
[00:00:04] Alice: Thanks for jumping on, I know it's late for you.
[00:00:11] SPEAKER_01: No problem at all, happy to make it work.
[00:00:19] Alice: Let's start with the roadmap for next quarter.
[00:00:27] SPEAKER_01: Sounds good, I've got a few updates on that.
```
