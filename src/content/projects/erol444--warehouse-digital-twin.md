---
repo: "Erol444/warehouse-digital-twin"
name: "warehouse-digital-twin"
description: "Warehouse reconstruction and multi-camera tracking and re-id"
readmeQualityOk: true
url: "https://github.com/Erol444/warehouse-digital-twin"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 153
forks: 31
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-12-22T02:02:12Z"
lastCommitAt: "2026-12-28T13:32:13Z"
lastReleaseAt: "2026-12-24T21:52:07Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 16
maintainers: ["Erol444"]
openGraphImageUrl: "https://opengraph.githubassets.com/a36c6a68d43638ebe9e9cfbfde89cb6d8e027e58fe705c552a4eef1358b3de5d/Erol444/warehouse-digital-twin"
---

# Warehouse digital twin

Follow people and forklifts across overhead fisheyes as the video arrives. The demo streams the [two-minute warehouse shift](https://huggingface.co/datasets/erik-kokalj/warehouse-fisheye-360) at playback speed or takes calibrated **RTSP / RTSPS** feeds. [Roboflow Cloud Streaming](https://docs.roboflow.com/deployment/roboflow-cloud/cloud-streaming) runs RF-DETR. The local client fuses observations, matches people with OSNet and updates [Rerun](https://rerun.io/) during inference.

The GIF shows the original Camera Lab visualization of the simulated warehouse. The live client uses Rerun. An operator can inspect the whole floor, six annotated camera panes and the same track ID in overlapping views.
