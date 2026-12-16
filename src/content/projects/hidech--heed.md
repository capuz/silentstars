---
repo: "hidech/heed"
name: "heed"
description: "Local meeting transcription, speaker diarization and AI notes for macOS (Apple Silicon). Live + post-stop, voice memory, nothing leaves your machine. Linux experimental."
readmeQualityOk: true
url: "https://github.com/hidech/heed"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [45, 34]
topics: ["ai-notes", "apple-neural-engine", "apple-silicon", "coreml", "granola-alternative", "local-first", "macos", "meeting-notes", "meeting-transcription", "offline"]
stars: 21
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-12T04:45:12Z"
lastCommitAt: "2026-12-16T16:24:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 50
undervaluedScore: 20
maintainers: ["hidech"]
openGraphImageUrl: "https://opengraph.githubassets.com/d77ee003129a165c6b5a6fce9ebcce5c9fc0779bfd82904977e2907f4a81f44e/hidech/heed"
---

Live while you talk. A full, higher-accuracy pass when you stop. Your audio never leaves your machine.

```bash
npx create-heed
```

> **Platform status, honestly:** heed is built and tested on **macOS with Apple Silicon** (M1 or newer, macOS 14+).
> **Linux is experimental**: the code path exists but lags the Mac engine and has known install gaps ([details](#platform-support)).
> **Windows is not supported.**

---

## Why heed

- **Nothing leaves your machine.** Speech recognition, diarization, and AI notes all run locally. No account, no API keys, no subscription, no upload.
- **Live and post-stop.** Text appears while you record. When you press stop, heed re-transcribes the whole recording with real timestamps for a clean final transcript.
- **Speakers by voice, not by login.** The final pass embeds each segment's voice and clusters by similarity, so it can tell people apart in any app, even when nobody is logged in.
- **Voice memory.** Rename a speaker once and heed recognizes that voice in later meetings. The voiceprints live in a local file on your disk.
- **Mic and system audio on separate channels.** Your voice and the call's audio are kept apart all the way through.
