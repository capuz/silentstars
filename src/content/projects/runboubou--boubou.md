---
repo: "runboubou/boubou"
name: "boubou"
description: "Open-source infrastructure for real-time voice AI. Build apps, games, and robots people can talk to."
readmeQualityOk: true
url: "https://github.com/runboubou/boubou"
homepage: "https://runboubou.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["cli", "llama-cpp", "local-ai", "rust", "speech-to-speech", "voice", "voice-assistant", "boubou", "speech-recognition", "text-to-speech"]
stars: 104
forks: 16
openIssues: 2
closedIssues: 549
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-02T04:30:32Z"
lastCommitAt: "2026-12-29T13:54:11Z"
lastReleaseAt: "2026-11-15T19:19:38Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 40
maintainers: ["LuozhuZhang", "EveGoodEvening"]
openGraphImageUrl: "https://opengraph.githubassets.com/d61c40c08df3e6b00516395f0d8e422ad03175b1f7496edd419281f9fe3658a4/runboubou/boubou"
---

Runs offline after setup. No account or cloud API key required.

BouBou downloads and runs speech and language models on your computer. Apps can use the same local runtime without bundling their own models.

## What you can build

- **Dictation.** Turn a recording into editable text and insert it at the cursor.
- **Audiobooks.** Narrate a chapter in the reader’s chosen voice and resume from a bookmark.
- **Games.** Let players talk to characters who know what just happened in the game.
- **Robots.** Run the models on a nearby computer so a small robot can hold a conversation.

## Try a model in the terminal

```sh
boubou run Qwen3.5-2B-Q4_K_M "What is 2 + 2?"
boubou run whisper-tiny sample.wav
boubou run kitten-tts:nano-0.8-int8 "Hello"
boubou run silero-vad:5 speech-16k.wav
```

Use a CLI build with `run` and the [matching workers](https://github.com/runboubou/boubou/blob/HEAD/engines/README.md#build-the-workers). The command downloads missing files and runs the model directly. Speech saves a WAV and prints its path. Use `--offline` to stay local. See the [CLI guide](https://github.com/runboubou/boubou/blob/HEAD/cli/README.md) for interactive chat, audio formats and piping.
