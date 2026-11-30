---
repo: "vita-epfl/MAD-World-Model-Code"
name: "MAD-World-Model-Code"
description: "Official implementation of MAD: Motion Appearance Decoupling for efficient Driving World Models."
readmeQualityOk: true
url: "https://github.com/vita-epfl/MAD-World-Model-Code"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 41
forks: 3
openIssues: 0
closedIssues: 1
watchers: 6
contributors: 4
recentReleases: 0
createdAt: "2026-01-15T12:42:44Z"
lastCommitAt: "2026-11-30T13:51:33Z"
status: "thriving"
tags: []
healthScore: 65
undervaluedScore: 24
maintainers: ["AhmadRHM"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0a122575cf1c4a680c927db66bedea0847c0184699f68cc4fbcd1db5d425157/vita-epfl/MAD-World-Model-Code"
---

# MAD-LTX

Controllable driving-video generation with motion and appearance decoupling.

MAD-LTX generates driving videos from a first frame, a text prompt, and optional structured controls such as ego motion, object motion, semantic segmentation, or HD maps. The method first predicts an intermediate motion representation, then conditions a second LTX-Video model on that motion video to generate the final RGB video.

**Bug fixes.** We corrected pose rendering, custom-control frame alignment, training cache pairing, and evaluation defaults. If you previously rendered OpenDV poses, regenerate the pose images and videos from the original HDF5 files, then rebuild their latent caches. The existing model weights work with the corrected controls. [Details and reproduction instructions](https://github.com/vita-epfl/MAD-World-Model-Code/blob/HEAD/docs/release-fixes.md)
