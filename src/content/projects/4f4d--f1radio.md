---
repo: "4f4d/f1radio"
name: "f1radio"
description: "Search F1 team radio by phrase or meaning, review transcripts and export timed captions. A Python library and terminal app with offline analysis."
readmeQualityOk: true
url: "https://github.com/4f4d/f1radio"
homepage: "https://4f4d.github.io/f1radio/"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["f1", "formula1", "openf1", "python", "radio", "cli", "motorsport", "semantic-search", "speech-recognition", "subtitles"]
stars: 6
forks: 4
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-03-21T08:54:33Z"
lastCommitAt: "2026-12-30T11:06:52Z"
lastReleaseAt: "2026-12-30T11:09:06Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 72
undervaluedScore: 62
maintainers: ["4f4d"]
openGraphImageUrl: "https://opengraph.githubassets.com/24d5a2e66070fe8f5603a47ce1e7a2fef24617d21b9f0860c157fb0d5c95c6cb/4f4d/f1radio"
---

# f1radio

Search F1 team radio in a terminal or from Python. Find selected calls from a race, search local transcripts and export timed captions for a replay.

[Try a search](https://4f4d.github.io/f1radio/#demo) · [Install options](https://github.com/4f4d/f1radio/blob/main/docs/installation.md) · [User guide](https://github.com/4f4d/f1radio/blob/main/docs/usage.md) · [Python integration](https://github.com/4f4d/f1radio/blob/main/docs/integration.md) · [Releases](https://github.com/4f4d/f1radio/releases)

A driver asks to pit. What did the engineer say 90 seconds earlier? [Forecast (0:50)](https://4f4d.github.io/f1radio/films.html#forecast) shows how to find both calls in the terminal and export subtitles and an edit list. The walkthrough uses fictional radio and includes English captions and a transcript.

## Try it offline

Use Python 3.9 or later in a virtual environment.

```sh
python -m pip install f1radio
f1radio demo
```

The demo searches five fictional calls. A literal search for **save fuel** finds one. The built-in racing vocabulary finds a second.

```text
AAA  Save fuel into the hairpin.
BBB  Lift and coast through six.
```
