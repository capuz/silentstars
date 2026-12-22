---
repo: "ttm/music"
name: "music"
description: "Extreme-fidelity synthesis of musical elements, based on the MASS framework"
readmeQualityOk: true
url: "https://github.com/ttm/music"
homepage: "https://ttm.github.io/music/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["additive-synthesis", "audio", "binaural", "change-ringing", "data-sonification", "dsp", "music", "music-composition", "psychoacoustics", "psychophysics"]
stars: 71
forks: 15
openIssues: 6
closedIssues: 33
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2016-02-20T11:11:35Z"
lastCommitAt: "2026-12-22T20:19:56Z"
lastReleaseAt: "2026-09-10T20:43:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 53
maintainers: ["ttm", "flaviomartil", "shivam-mishra-music"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/52149556/14293373-be50-45a6-ab48-31a8b4f5b729"
fundingLinks: ["GITHUB:https://github.com/ttm", "CUSTOM:https://biosyncare.com"]
---

# Music

**Extreme-fidelity synthesis of musical elements.**

Music generates and manipulates sound in LPCM audio, sample by sample. It
implements [MASS (Music and Audio in Sample Sequences)](https://github.com/ttm/mass/),
a collection of psychophysical descriptions of musical elements expressed as
equations and corresponding Python routines.

```python
import music

# a chromatic scale, written to a WAV file
notes = [music.note(440 * 2 ** (i / 12), duration=0.25) for i in range(13)]
scale = [music.adsr(sonic_vector=n) for n in notes]   # so the joins are silent
music.write_wav_mono(music.horizontal_stack(*scale), "scale.wav")
```

The `adsr` is not decoration. A note ends wherever its phase lands and the
next one opens at the bottom of its wavetable, so concatenating them raw
steps -- by up to the full scale, and on nine of this scale's twelve joins.
An envelope runs each note to silence at both ends, which is what makes the
joins joins rather than clicks.
