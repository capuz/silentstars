---
repo: "livekit/livekit-wakeword"
name: "livekit-wakeword"
description: "An open-source wake word library for creating voice-enabled applications."
readmeQualityOk: true
url: "https://github.com/livekit/livekit-wakeword"
homepage: "https://livekit.github.io/livekit-wakeword/"
language: "Python"
languages: ["Python"]
languagePcts: [46]
topics: ["wakeword"]
stars: 335
forks: 66
openIssues: 0
closedIssues: 20
watchers: 2
contributors: 14
recentReleases: 6
createdAt: "2026-02-26T10:52:31Z"
lastCommitAt: "2026-12-15T23:38:14Z"
lastReleaseAt: "2026-12-01T08:20:08Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 39
maintainers: ["pham-tuan-binh", "dependabot[bot]", "kyle-livekit"]
openGraphImageUrl: "https://opengraph.githubassets.com/c260db8e1384fd3937fcc913a71791cf278f6745275c409e0b7757ce64ea3605/livekit/livekit-wakeword"
---

# LiveKit WakeWord

**[Why LiveKit WakeWord](#why-livekit-wakeword) · [Comparison](#comparison) ·
[Guides and examples](#guides-and-examples) · [Train your own](#train-a-wake-word) ·
[Models](#models) · [Development](#development)**

LiveKit WakeWord is an open-source toolkit for training and running wake word models. You provide
a phrase, and the training CLI generates speech with LiveKit Inference TTS and adapts a pretrained
encoder to recognize it. The resulting model runs locally in Python, Swift, JavaScript (browser and Node) or on an ESP32, without
sending audio to a server. You do not need to record your own training data.

> **Important**
>
> The original LiveKit WakeWord implementation, based on openWakeWord, is deprecated.
> LiveKit WakeWord now uses LiveKit's own pretrained encoders. In our “hey livekit” benchmark,
> the standard model detected 89% of wake words at 0.5 false alarms per hour, compared with 46%
> for openWakeWord 0.6. It used 16.5 ms of CPU time per second of audio, compared with 29.5 ms.
> Models from the deprecated implementation are not compatible with the new clients;
> [retrain your phrase](#train-a-wake-word) to upgrade.
