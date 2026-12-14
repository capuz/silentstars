---
repo: "hypeapps/ams2-qvfr"
name: "ams2-qvfr"
description: "Quad views foveated rendering and DLSS/DLAA/DLSS5/FSR mod for Automobilista 2 VR"
readmeQualityOk: true
url: "https://github.com/hypeapps/ams2-qvfr"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 33
forks: 3
openIssues: 4
closedIssues: 15
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-10-31T16:51:32Z"
lastCommitAt: "2026-12-14T19:31:51Z"
lastReleaseAt: "2026-12-13T17:29:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 92
undervaluedScore: 44
maintainers: ["hypeapps", "skryvel"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a28db2cccb0f1d88cae8723000761d056b0ebd5428fe83855eb6aefe5969b7b/hypeapps/ams2-qvfr"
---

# AMS2 QVFR

**Experimental** quad views foveated rendering for Automobilista 2 in VR.

The game renders each eye in two parts: the whole field of view at a lower pixel density (the *outer* view) and a smaller area at full density (the *focus* view).

The mod puts both together for each eye before the image goes to the headset.

You get a sharp image where you look and render far fewer pixels, so you have headroom for higher settings or a steadier frame rate.

On NVIDIA RTX graphics cards the mod can also replace the game's TAA with NVIDIA DLSS (DLAA or Super Resolution). On other graphics cards it can use AMD FSR.

**This tool will always be free and open source, with no subscriptions, memberships or donations.
You can support the project by testing and providing logs.**
