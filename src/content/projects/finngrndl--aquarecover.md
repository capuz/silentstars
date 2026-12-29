---
repo: "FinnGrndl/AquaRecover"
name: "AquaRecover"
description: "Cross-platform underwater photo and video color-restoration app"
readmeQualityOk: true
url: "https://github.com/FinnGrndl/AquaRecover"
language: "Dart"
languages: ["Dart"]
languagePcts: [72]
topics: ["editing", "photo", "photography"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-06-03T10:25:46Z"
lastCommitAt: "2026-12-29T10:25:39Z"
lastReleaseAt: "2026-10-31T22:04:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 55
maintainers: ["claude", "github-actions[bot]", "FinnGrndl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1258162596/09eb9392-3e34-4405-963d-6c62d6322ba5"
---

Recover color, rebuild contrast, inspect every change, and keep the original untouched.

## Underwater light is the problem

A camera does not see the same scene below the surface that it would see in
air. Water absorbs warm wavelengths first. Reds and oranges disappear with
distance, blue or green begins to dominate, haze lowers local contrast, and
artificial light can produce a completely different color balance a few
centimeters away.

A global white-balance correction can move the whole image toward neutral, but
it cannot describe all of that. Push it too far and open water turns magenta;
hold it back and the diver, reef, or wreck never regains warmth.

AquaRecover treats the photo as an underwater scene rather than a badly chosen
color temperature. It measures channel loss and luminance, estimates how much
warm color can safely return, separates open water from textured subjects, and
rebuilds tone before applying the familiar editing controls. The automatic
result is a starting point, not a locked decision.
