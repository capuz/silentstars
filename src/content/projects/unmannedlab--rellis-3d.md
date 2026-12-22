---
repo: "unmannedlab/RELLIS-3D"
name: "RELLIS-3D"
description: "RELLIS-3D: A Multi-modal Dataset for Off-Road Robotics"
readmeQualityOk: true
url: "https://github.com/unmannedlab/RELLIS-3D"
homepage: "https://unmannedlab.github.io/research/RELLIS-3D"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [85]
topics: ["ros-bag", "lidar", "off-road", "semantic-segmentation", "dataset", "image-segmentation", "3d-segmentation"]
stars: 477
forks: 60
openIssues: 38
closedIssues: 14
watchers: 12
contributors: 4
recentReleases: 0
createdAt: "2020-10-22T04:00:15Z"
lastCommitAt: "2026-12-22T20:14:48Z"
lastReleaseAt: "2021-03-05T03:05:02Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 81
undervaluedScore: 17
maintainers: ["maskjptamu"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3fe4961768db8f4b6405edb5b7daa33b40c85ebd1d1c4a0d828bfcb59819c5e/unmannedlab/RELLIS-3D"
---

Peng Jiang<sup>1</sup>, Philip Osteen<sup>2</sup>, Maggie Wigness<sup>2</sup> and Srikanth Saripalli<sup>1</sup><br>
1. <a href="https://www.tamu.edu/">Texas A&M University; </a>&emsp;2. <a href="https://www.arl.army.mil/">CCDC Army Research Laboratory</a><br>

## Updates
* 11/26/2020 v1.0 release
* 02/25/2021 improve camera and lidar calibration parameter
* 03/04/2021 update ROS bag with new tf (v1.1 release)
* 06/14/2021 fix missing labels of point cloud and fix wrong poses
* 01/24/2022 add Velodyne point clouds in kitti format and labels transfered from Ouster
* 12/22/2026 recover and validate multi-sensor calibration (camera intrinsics, Ouster↔Basler, Velodyne↔Ouster, Nerian stereo, IMU, GPS/VN-300), add `calibration/` recovery toolkit, and fix `vel2os1.yaml` inversion bug in `utils/lidar2img.ipynb`
## Overview
Semantic scene understanding is crucial for robust and safe autonomous navigation, particularly so in off-road environments. Recent deep learning advances for 3D semantic segmentation rely heavily on large sets of training data; however, existing autonomy datasets represent urban environments or lack multimodal off-road data.
