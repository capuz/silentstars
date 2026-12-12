---
repo: "hikashop-nicolas/subedit"
name: "subedit"
description: "Standalone, client-side subtitle editor (SRT/VTT/ASS) with on-device auto-transcription (Whisper), translation and muxing back into the video. No server, no upload."
readmeQualityOk: true
url: "https://github.com/hikashop-nicolas/subedit"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-07-14T03:14:58Z"
lastCommitAt: "2026-12-12T21:30:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 13
maintainers: ["hikashop-nicolas"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a765681de300c8f355bdc891f548987dd0390f00a0ede9abaa6fb57aac4863e/hikashop-nicolas/subedit"
---

# subedit

A standalone, framework-agnostic, client-side **subtitle editor** for 18 formats (SRT, VTT,
ASS/SSA, MicroDVD, LRC, TTML, SBV, SubViewer, SAMI, MPL2, YouTube JSON, Spruce STL, TMPlayer,
CSV, QuickTime Text, DVD Studio Pro, plain JSON and TTXT). It parses a subtitle file into an
editable cue list, lets you edit timings and
text with a video/waveform preview and live CPS/duration feedback, and writes the changes
**back into your file byte-for-byte** for well-formed files. Open a video and it becomes a
media project with multiple subtitle tracks: it reads the embedded tracks, **transcribes**
the audio (Whisper), **translates** a track into another language, and **saves the tracks
back into the video file**. Everything runs in the browser, on device: no server, no
upload, and models/media are streamed so multi-GB files never sit in RAM.

## ▶ Try it

**[Open subedit →](https://hikashop-nicolas.github.io/subedit/)**
