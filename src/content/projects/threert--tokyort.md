---
repo: "threert/TokyoRT"
name: "TokyoRT"
description: "Tokyo from survey data, streamed as virtual geometry and lit by hybrid ray tracing, on ThreeRT."
readmeQualityOk: true
url: "https://github.com/threert/TokyoRT"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 11
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-11-23T05:38:45Z"
lastCommitAt: "2026-12-28T14:38:37Z"
lastReleaseAt: "2026-12-27T13:14:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 39
maintainers: ["doodlewind", "kvnloo", "yifewind"]
openGraphImageUrl: "https://opengraph.githubassets.com/86b4120da2f5c58f70e39a77240820790052e7aabaf008b422b92adfde61a54e/threert/TokyoRT"
---

# TokyoRT

251 km² of Tokyo and 720,000 buildings from survey data, streamed as virtual geometry and drawn by three.js r188 with ThreeRT's hybrid ray tracing. Stand under the railway bridge at Shibuya, press `G`, and rise until the whole city is in sight: no loading screens, and no levels of detail that switch.

**To see it, build it on your own machine**: four commands, [below](#building-it). Neither the survey data nor the baked city is in this repository.

## How it is made

What a survey knows comes in as data: the shape of a building, the way of a street, the name of a station. What it does not know is worked out by rules that hold for all of the city: windows, joints, stains, signs, kerbs, cracks in the road, car parks, trees in raised beds. There is no code for one place.
