---
repo: "peterkmurphy/chordgenerator"
name: "chordgenerator"
description: "A Django application for enumerating all possible chords in a selected scale."
readmeQualityOk: true
url: "https://github.com/peterkmurphy/chordgenerator"
language: "HTML"
languages: ["HTML"]
languagePcts: [78]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2013-06-28T08:59:24Z"
lastCommitAt: "2026-12-16T09:09:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 75
undervaluedScore: 35
maintainers: ["peterkmurphy"]
openGraphImageUrl: "https://opengraph.githubassets.com/e01c03ab4483c145aa6925f26560829fb2af5e7608f0cbb19f8c22d83c29ca08/peterkmurphy/chordgenerator"
---

# Chord Generator

## About

**Chord Generator** is a Django application for enumerating all possible chords
in a selected scale. In particular, **Chord Generator** will show what the chord
is for a given *chord type* and *position*, if such a chord exists. A demonstration
is available [here](http://www.pkmurphy.com.au/chordgenerator/).

## Installation and Dependencies

```bash
pip install chordgenerator
```

Once installed, add `"chordgenerator"` to your `INSTALLED_APPS` list in `settings.py`,
and add the desired URL in one of the `urls.py` files.

Apart from [Django](https://www.djangoproject.com/) (≥ 5.2), the app depends on
[musictheory](https://pypi.org/project/musictheory/) (≥ 0.7.0). This package —
also made by myself — is the guts of the application, and can be used outside of
Django. It contains classes for musical temperaments, scales and chords.

Chord playback uses plain browser APIs only (standard DOM events and the
[Web Audio API](https://webaudio.github.io/web-audio-api/)). There is no jQuery
or other JavaScript library dependency.
