---
repo: "TerboucheHacene/visual_localization"
name: "visual_localization"
description: "Vision-based GNSS-Free Localization for UAVs in the Wild"
readmeQualityOk: true
url: "https://github.com/TerboucheHacene/visual_localization"
homepage: "https://visual-satellite-localization.readthedocs.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["homography-estimation", "keypoint-detection", "localization", "satellite-imagery", "superglue", "superpoint", "uavs"]
stars: 170
forks: 43
openIssues: 7
closedIssues: 1
watchers: 5
contributors: 1
recentReleases: 0
createdAt: "2024-02-21T20:06:34Z"
lastCommitAt: "2026-12-15T10:03:39Z"
status: "thriving"
tags: []
healthScore: 72
undervaluedScore: 21
maintainers: ["TerboucheHacene"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd905871bd50eaa7148063911af0f8c43db890db963d5fc53853b8c787d8b737/TerboucheHacene/visual_localization"
---

# Visual Localization for UAVs using Satellite Imagery

This repo implements the algorithms described in the paper [Vision-based GNSS-Free Localization for UAVs in the Wild](https://arxiv.org/abs/2210.09727). The original implementation of the paper can be found [here](https://github.com/TIERS/wildnav).

This repo extends the original implementation by adding new features and improvements. The main features of the repo are:
* **TMS Downloader**: Download satellite imagery from TMS servers.
* **Visual Localization**: Given a query image, the system will localize the UAV in the satellite geo-referenced database.
* **Key Point Detection, Description and Matching**: a wrapper around SuperPoint and SuperGlue for key point detection, description and matching.
* **Drone Image Dataset**: a dataset of drone images with metadata that can be used to assess the accuracy of the localization algorithm.
* **Satellite Geo-Referenced Database**: a geo-referenced database that contains the satellite images.
* **Query Processor**: a class that processes the query images (e.g., align the query images with the satellite images).
