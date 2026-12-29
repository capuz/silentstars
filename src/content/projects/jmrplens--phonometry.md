---
repo: "jmrplens/phonometry"
name: "phonometry"
description: "Standards-conformant acoustics library for Python: measurement and metrology, building, environmental and room acoustics, psychoacoustics, electroacoustics, vibration, underwater and aircraft/rotorcraft noise. Every method is implemented from the standard and validated against reference data, with teaching-style docs (formerly PyOctaveBand)."
readmeQualityOk: true
url: "https://github.com/jmrplens/phonometry"
homepage: "https://phonometry.dev/"
language: "Python"
languages: ["Python", "MDX"]
languagePcts: [66, 22]
topics: ["acoustics", "frequency-analysis", "dsp", "filter-bank", "iec-61260", "metrology", "noise-measurement", "signal-processing", "sound-level-meter", "iec-61672"]
stars: 148
forks: 27
openIssues: 0
closedIssues: 24
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2020-06-28T23:01:25Z"
lastCommitAt: "2026-12-29T21:51:51Z"
lastReleaseAt: "2026-01-06T17:07:28Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 47
maintainers: ["jmrplens", "grammy-jiang", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/275682981/500462bc-4014-4d7f-9702-30929f9fb9a6"
fundingLinks: ["GITHUB:https://github.com/jmrplens", "KO_FI:https://ko-fi.com/jmrplens"]
discussionCount: 5
---

# phonometry

> *phonometry*, the measurement of sound. Formerly published as **PyOctaveBand**.

Acoustic measurement toolkit for Python, from fractional octave-band filters,
weighting and sound level metrology to psychoacoustics, rooms and buildings,
materials, vibration, environmental, aircraft and underwater acoustics,
electroacoustics and wave simulation. Every metric is implemented from its
governing standard and numerically checked against it: the auto-generated
[conformance report](https://github.com/jmrplens/phonometry/blob/main/docs/CONFORMANCE.md)
runs 2037 conformance checks across 113 domains, against
230 normative designations and 124 further published sources, each pinning an
expected normative value to the value the library computes, and CI regenerates
it on every pull request. Filters meet the class 1 mask of
**IEC 61260-1:2014 / ANSI S1.11-2004**, and the octave and one-third-octave
banks are class 1 on every requirement the 2014 edition grades on a design.
Weightings and levels are class 1 per
**IEC 61672-1:2013**.
