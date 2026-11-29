---
repo: "scheb/sound-to-light-osc"
name: "sound-to-light-osc"
description: "Real-time detection of beats from audio, sending out OSC signals for sound-to-light control 🎵💡"
readmeQualityOk: true
url: "https://github.com/scheb/sound-to-light-osc"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["beat-detection", "sound-to-light", "osc", "real-time", "python", "audio-analysis"]
stars: 85
forks: 16
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2019-04-21T13:06:42Z"
lastCommitAt: "2026-11-29T12:24:51Z"
lastReleaseAt: "2026-05-04T09:21:16Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 90
undervaluedScore: 22
maintainers: ["scheb"]
openGraphImageUrl: "https://opengraph.githubassets.com/a15c5bc2d6ccd78764660ee0da46fcdc64b17574c7360e815c5e3a8ae7f3f329/scheb/sound-to-light-osc"
fundingLinks: ["GITHUB:https://github.com/scheb"]
---

sound-to-light-osc (2.x)
========================

Real-time detection of beats with Python from an audio input device (typically "Stereo Mix"). Outputs OSC signals,
to be used for sound-to-light control.

It keeps track of the music "intensity" (calm, normal, intense) to switch lighting programs.

I use [QLC+](https://github.com/mcallegari/qlcplus) for DMX control.

Required modules
----------------

- Python 3.8+
- PyAudio
- PyQt5
- scipy
- python-osc

Install dependencies from `requirements.txt`:

```bash
pip install -r requirements.txt
```

Usage
-----

`python src\beat_detector.py`

OSC Signals
-----------

OSC signals are sent to `127.0.0.1:7701`, which can be changed in `src/beat_detector.py`.

- `/beat` is sent for every beat detected.
- `/bar` is sent to change the lighting scene.
- `/prog1` - `/prog8` is sent to change lighting programs (available have to be configured in `src/beat_detector.py`)

Technical Overview
------------------

The application is structured into several key components:
