---
repo: "aboard-io/stellate"
name: "stellate"
description: "A generative music instrument: 274 genres as points in a deterministic vector space, sampled from General MIDI with per-voice Faust effects, rendered live in the browser. Draw a path across a star map and hear wherever you are."
readmeQualityOk: true
url: "https://github.com/aboard-io/stellate"
homepage: "https://stellate.app"
language: "C++"
languages: ["C++", "JavaScript"]
languagePcts: [50, 44]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-11T03:22:59Z"
lastCommitAt: "2026-12-25T03:55:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 45
maintainers: ["ftrain"]
openGraphImageUrl: "https://opengraph.githubassets.com/6492d415e68bd256128b4e2845c4fdca330890df9322d5b659b40eb37588ade3/aboard-io/stellate"
---

# Stellate 88

A synthesizer and a place to write songs, in a web page. Everything in it is made with small scripts you can open and change: the songs, the genres, the effects and the pictures.

## Play it

You need Python 3 and a recent browser. From this folder:

```sh
python3 -m http.server 8088 --bind 127.0.0.1 --directory ui
```

Open <http://127.0.0.1:8088/>. A song called RIVER is loaded. Press Play.

Then make your own. [A first song in five minutes](http://127.0.0.1:8088/#manual.first-song/in) is a page in the app with boxes to press RUN on. The same text is [here](https://github.com/aboard-io/stellate/blob/HEAD/ui/docs/first-song.md).

| To | Go to |
| --- | --- |
| Look around | **Map**, at the top right: everything there is, to zoom into. **Library** is the same as a list |
| Play without a plan | [Dub Cartridge](http://127.0.0.1:8088/#studio:dub-cartridge/in) or [an acid line](http://127.0.0.1:8088/#studio:acid/in) |
| Write or read a script | [Scripts](http://127.0.0.1:8088/#room:script/in) |
| Use a phone | [On a phone](https://github.com/aboard-io/stellate/blob/HEAD/docs/IPHONE.md) |

## Write a song as a script

Save this as `build/hello.spl`:
