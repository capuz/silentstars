---
repo: "ShenhanQian/Flow4RT"
name: "Flow4RT"
description: "Official repo for \"Flow4RT: Seeing Motion through Geometry\""
readmeQualityOk: true
url: "https://github.com/ShenhanQian/Flow4RT"
homepage: "https://shenhanqian.github.io/flow4rt"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["4d-reconstruction", "4d-tracking", "computer-vision", "deep-learning"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-26T21:27:45Z"
lastCommitAt: "2026-12-01T09:04:58Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 14
maintainers: ["ShenhanQian"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7fe277b4de0417984243c5a83fb5ef36ba762f6079197e2db6de45bacf8a49a/ShenhanQian/Flow4RT"
---

# Flow4RT: Seeing Motion through Geometry

[Shenhan Qian](https://shenhanqian.github.io)<sup>1,2</sup> &nbsp;
[Shangzhe Wu](https://elliottwu.com)<sup>3</sup> &nbsp;
[Daniel Cremers](https://cvg.cit.tum.de/members/cremers)<sup>1,2</sup>

[Project page](https://shenhanqian.github.io/flow4rt)

Flow4RT reconstructs dynamic scenes and tracks their points in world space from a monocular video in
a single feed-forward pass. For every view it predicts a local point map, and toward a target view a
displaced point map with a rigidity map; their rigidity-weighted alignment recovers camera motion,
reconstruction and 3D tracks.
