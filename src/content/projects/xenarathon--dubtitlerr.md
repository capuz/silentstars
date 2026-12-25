---
repo: "XenaRathon/DubTitlerr"
name: "DubTitlerr"
description: "Self-hosted English subtitles that match the English dub of your anime library, with signs and songs on screen."
readmeQualityOk: true
url: "https://github.com/XenaRathon/DubTitlerr"
homepage: "https://dubtitlerr.com"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["accessibility", "accessibility-automation", "accessibility-tools", "anime", "docker", "dubtitles", "faster-whisper", "plex", "plex-media-server", "plexmediaserver"]
stars: 12
forks: 3
openIssues: 73
closedIssues: 43
watchers: 0
contributors: 6
recentReleases: 9
createdAt: "2026-06-30T21:56:15Z"
lastCommitAt: "2026-12-25T10:58:35Z"
lastReleaseAt: "2026-12-22T12:31:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 54
maintainers: ["XenaRathon"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbb02ea8f8ea1306c902bec745baf12432567494d97fc95d3035184777c650de/XenaRathon/DubTitlerr"
---

# DubTitlerr

DubTitlerr transcribes English dub audio into subtitles and merges on-screen signs and songs into the same track.

## The problem

The English subtitles shipped with most anime translate the Japanese script, not the English dub, so watching dubbed with them on gives you two scripts at once.
Meanwhile the translated on-screen signs and songs live on a separate track, and most players show only one subtitle track at a time.
DubTitlerr produces one track that carries the dub dialogue with the signs and songs merged in.

## How it works

```mermaid
flowchart LR
    A[English dub audio] --> B[Transcribe<br/>Whisper]
    B --> C[Reflow<br/>into cards]
    C --> D[Fix names<br/>per-show glossary]
    D --> E[Repair<br/>LLM]
    E --> F[Hallucination<br/>gate]
    F --> G[Merge signs<br/>and songs]
    G --> H[Sidecar file, or mux<br/>+ Plex refresh]
    E -. changed lines .-> R[Review queue<br/>in the web UI]
```
