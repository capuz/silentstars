---
repo: "4f4d/f1radio"
name: "f1radio"
description: "F1 team radio clips enriched with full race context — positions, gaps, tyres, events, overtakes"
readmeQualityOk: true
url: "https://github.com/4f4d/f1radio"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["f1", "formula1", "openf1", "python", "radio"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-03-21T08:54:33Z"
lastCommitAt: "2026-12-29T13:51:35Z"
lastReleaseAt: "2026-12-29T12:30:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["4f4d"]
openGraphImageUrl: "https://opengraph.githubassets.com/65048de11997b447fd1bb10abf64a256e3145ed78777594cd37e16a9dfc3dc1e/4f4d/f1radio"
---

# f1radio

Explore selected F1 team radio clips alongside positions, tyres, gaps and race events. The terminal tool and Python library use [OpenF1](https://openf1.org/docs/#team-radio) by default from 2023. Choose [F1Archive](https://f1archive.org/docs) for historical radio from 2018, or compare both indexes. No FastF1 installation, F1 TV login, API key or paid service is required.

## Install

```bash
python -m pip install f1radio
python -m pip install 'f1radio[playback]'  # optional audio player
```

Python 3.9 or later. On macOS and Linux, quote extras in the shell. See [GitHub Releases](https://github.com/4f4d/f1radio/releases) for versioned wheels and source archives. To install a downloaded wheel, run `python -m pip install path/to/file.whl`.

## Browse in the terminal

Install the optional browser in a virtual environment. It includes the player for individual MP3s.

```sh
python -m pip install --upgrade 'f1radio[tui]'
f1radio tui
```

You can also open a race directly, revisit a cached session by key or inspect a saved timeline.

```sh
f1radio tui 2026 Canada --source merged
f1radio tui --session-key 11291 --offline
f1radio tui --file japan-replay.json
```
