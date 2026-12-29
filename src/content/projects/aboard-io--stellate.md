---
repo: "aboard-io/stellate"
name: "stellate"
description: "A generative music instrument: 274 genres as points in a deterministic vector space, sampled from General MIDI with per-voice Faust effects, rendered live in the browser. Draw a path across a star map and hear wherever you are."
readmeQualityOk: true
url: "https://github.com/aboard-io/stellate"
homepage: "https://stellate.app"
language: "JavaScript"
languages: ["JavaScript", "C++"]
languagePcts: [58, 35]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-11T03:22:59Z"
lastCommitAt: "2026-12-29T11:57:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["ftrain"]
openGraphImageUrl: "https://opengraph.githubassets.com/44211ebe03320c212809de289b0741c2d94265e9a53168dac571cc002f3107f0/aboard-io/stellate"
---

# Stellate 88

A synthesizer and a place to write songs, in a web page. Everything in it is made with small scripts you can open and change: the songs, the genres, the effects and the pictures.

## Use the SDK

Start with the [kit guide](https://github.com/aboard-io/stellate/blob/HEAD/docs/KITS.md) or [a working MusicKit example](https://github.com/aboard-io/stellate/blob/HEAD/kits/music-kit/SKILL.md). With Node 24 and Python 3 installed, run `npm ci`, `npm run docs:build` and `npm run docs:serve`. Open <http://127.0.0.1:4173/> to search the handbook, the playable manual’s text and the native and SPL references.

## Play it

You need Python 3 and a recent browser. From this folder:

```sh
python3 -m http.server 8088 --bind 127.0.0.1 --directory ui
```

Open <http://127.0.0.1:8088/>. A song called RIVER is loaded. Press Play.

Then make your own. [A first song in five minutes](http://127.0.0.1:8088/#manual.first-song/in) is a page in the app with boxes to press RUN on. The same text is [here](https://github.com/aboard-io/stellate/blob/HEAD/ui/docs/first-song.md).
