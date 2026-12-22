---
repo: "runboubou/boubou"
name: "boubou"
description: "Open-source infrastructure for real-time voice AI. Build apps, games, and robots people can talk to."
readmeQualityOk: true
url: "https://github.com/runboubou/boubou"
homepage: "https://runboubou.com"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [66, 30]
topics: ["cli", "llama-cpp", "local-ai", "rust", "speech-to-speech", "voice", "voice-assistant", "boubou", "speech-recognition", "text-to-speech"]
stars: 103
forks: 15
openIssues: 37
closedIssues: 366
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-02T04:30:32Z"
lastCommitAt: "2026-12-22T20:25:39Z"
lastReleaseAt: "2026-11-15T19:19:38Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["EveGoodEvening", "LuozhuZhang"]
openGraphImageUrl: "https://opengraph.githubassets.com/950defb6cb8af0ad62a38fd90b77cd3de6b1a617b9e30fa41ca0085d42723d7d/runboubou/boubou"
---

Runs offline after setup. No account or cloud API key required.

BouBou downloads and runs speech and language models on your computer. Apps can use the same local runtime without bundling their own models.

## What you can build

- **Dictation.** Turn a recording into editable text and insert it at the cursor.
- **Audiobooks.** Narrate a chapter in the reader’s chosen voice and resume from a bookmark.
- **Games.** Let players talk to characters who know what just happened in the game.
- **Robots.** Run the models on a nearby computer so a small robot can hold a conversation.

## Connect your app

Choose a pipeline model such as Pocket TTS to use the OpenAI-compatible API. Integrated Liquid models support direct conversations but don’t expose these endpoints.

| Task | Local API | Result |
| --- | --- | --- |
| Transcribe a recording | `POST /v1/audio/transcriptions` | Text |
| Read text aloud | `POST /v1/audio/speech` | WAV or PCM audio |
| Talk in real time | `WebSocket /v1/realtime` | Live audio and events |

Start a local server with the BouBou CLI.

```sh
boubou serve pocket-tts:english_2026-10 --local
```
