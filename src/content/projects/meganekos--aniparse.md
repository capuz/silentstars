---
repo: "MeGaNeKoS/Aniparse"
name: "Aniparse"
description: "Anime video filename parser in Python, based on Anitomy with a lot of enhancement"
readmeQualityOk: true
url: "https://github.com/MeGaNeKoS/Aniparse"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 3
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2022-11-23T23:46:28Z"
lastCommitAt: "2026-12-12T18:02:00Z"
lastReleaseAt: "2026-12-12T18:47:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 50
maintainers: ["MeGaNeKoS"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b4def36269cb07d658bc2a1681c0fa3c980dcd08311dfb1c69d77c48e383f7e/MeGaNeKoS/Aniparse"
---

# Aniparse

Aniparse turns anime filenames into structured metadata. It combines keywords, filename patterns and nearby context to decide whether a number belongs to a title, an episode, a season or another field.

Based on [Anitomy](https://github.com/erengy/anitomy).

## Installation

Aniparse requires Python 3.11 or newer and targets [stable Python branches](https://devguide.python.org/versions/) that receive bug fixes or security fixes at release time.

```sh
python -m pip install aniparse
```

## Usage

```python
from aniparse import parse

name = "[TaigaSubs]_Toradora!_(2008)_-_01v2_-_Tiger_and_Dragon_[1280x720_H.264_FLAC][1234ABCD].mkv"
result = parse(name)
print(result["series"][0])
print(result["video_resolution"])
```

```text
{'title': 'Toradora!', 'year': [{'number': 2008}], 'episode': [{'number': 1, 'release_version': '2', 'title': 'Tiger and Dragon'}]}
[{'video_height': 720, 'video_width': 1280}]
```

`parse()` returns a dictionary or `None` for empty input. Missing fields are omitted. Reuse an `Aniparse` instance to parse many filenames with the same library, keywords, rules or configuration.
