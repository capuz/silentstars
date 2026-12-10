---
repo: "geraldmwangi/GuitarMidi-LV2"
name: "GuitarMidi-LV2"
description: "A concept for guitar to midi as an lv2 plugin"
readmeQualityOk: true
url: "https://github.com/geraldmwangi/GuitarMidi-LV2"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "C++"]
languagePcts: [46, 34]
stars: 120
forks: 8
openIssues: 4
closedIssues: 20
watchers: 6
contributors: 4
recentReleases: 3
createdAt: "2017-09-14T11:43:05Z"
lastCommitAt: "2026-12-10T15:52:39Z"
lastReleaseAt: "2026-12-03T11:02:27Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 94
undervaluedScore: 48
maintainers: ["geraldmwangi", "tristantarrant", "tothoseofus"]
openGraphImageUrl: "https://opengraph.githubassets.com/082a22cf303932eddbe151005d69ec9472b2012c7b294b3fc04cf866c836ed61/geraldmwangi/GuitarMidi-LV2"
fundingLinks: ["GITHUB:https://github.com/geraldmwangi"]
discussionCount: 4
---

# GuitarMidi-LV2

A concept for guitar to midi as an lv2 plugin. GuitarMidi-LV2 analyses the signal of a guitar in standard tuning E A D g b e extracts the notes played.
It deploys a bank of butterworth bandpass filters to separate the polyphonic audio into monophonic frequency segments, which are then analysed for multiple fundamental frequencies by a custom neural net.

## Licensing

Project-authored plugin code outside [`python/`](https://github.com/geraldmwangi/GuitarMidi-LV2/blob/HEAD/python) is licensed under the GNU General Public License, version 3 any later version, unless a file carries a different notice. Third-party components retain their respective licenses.
