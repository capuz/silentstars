---
repo: "evanyeyeye/rainbow"
name: "rainbow"
description: "Read chromatography and mass spectrometry binary files."
readmeQualityOk: true
url: "https://github.com/evanyeyeye/rainbow"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 72
forks: 25
openIssues: 1
closedIssues: 21
watchers: 9
contributors: 10
recentReleases: 0
createdAt: "2022-01-14T01:10:28Z"
lastCommitAt: "2026-12-09T17:14:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 38
maintainers: ["ekwan", "p3bm"]
openGraphImageUrl: "https://opengraph.githubassets.com/d535774cc8ea684959d5b982c2d7df02605afe0faee8ccd801c8e9570f26d1c5/evanyeyeye/rainbow"
---

# rainbow

*rainbow* provides programmatic access to the raw data encoded in chromatography and mass spectrometry binary files. This library supports the following vendors and detectors:

| Container | File | Data | Parse with |
| --- | --- | --- | --- |
| **Agilent `.D`** | `.uv` | UV spectrum (supports incomplete files) | |
| | `.ch` | UV, FID, CAD, and ELSD channels | |
| | `.ms` | MS (supports incomplete files) | |
| | `MSProfile.bin` | HRMS and ICP-MS profile spectrum | `hrms=True` |
| | `MSPeak.bin` | centroid (peak-picked) spectrum | `centroid=True` |
| **Agilent `.dx`** (OpenLab CDS) | `.UV` | DAD spectrum | |
| | `.CH` | single-wavelength UV/DAD signals | |
| | `.IT` | instrument telemetry, as analog data | `telemetry=True` |
| **Agilent `.sirslt`** (OpenLab CDS result folder) | `.dx` | everything a `.dx` holds (UV/DAD, FID, telemetry) | |
| | `MSPeak.bin` | single-quad LC/MS or GC/MS centroid spectrum | `centroid=True` |
| | `.acaml` | instrument, and whether the run is LC or GC (`metadata['technique']`) | |
| **Waters `.raw`** | `CHRO` | CAD and ELSD, plus miscellaneous analog data | |
| | `FUNC` | UV and MS | |
