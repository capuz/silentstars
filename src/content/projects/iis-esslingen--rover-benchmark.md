---
repo: "iis-esslingen/rover_benchmark"
name: "rover_benchmark"
description: "[T-RO 2025] The ROVER Visual SLAM Benchmark"
readmeQualityOk: true
url: "https://github.com/iis-esslingen/rover_benchmark"
homepage: "https://iis-esslingen.github.io/rover/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [80, 20]
topics: ["localization", "outdoor-localization", "visual-inertial-odometry", "visual-inertial-slam", "visual-slam", "benchmark"]
stars: 43
forks: 4
openIssues: 0
closedIssues: 4
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2024-12-04T06:56:04Z"
lastCommitAt: "2026-12-07T12:30:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 37
maintainers: ["FaSch87"]
openGraphImageUrl: "https://opengraph.githubassets.com/40194175335be5572abc6423d4617d3394161afb7f3462217a87efcace84861e/iis-esslingen/rover_benchmark"
---

The ROVER Visual SLAM Benchmark

    
  
  
  

## News <a name="news"></a>
- **`[2024/12/05]`** Initial code release.
- **`[2025/05/20]`** ROVER is accepted to IEEE Transactions on Robotics.
- **`[2025/05/25]`** Dataset released on [HuggingFace](https://huggingface.co/datasets/iis-esslingen/ROVER) and our [data server](https://fdm.hs-esslingen.de/schmidt2025rover/). See Utility section for HuggingFace [download script](https://github.com/iis-esslingen/rover_benchmark/blob/main/utils/download.py).
- **`[2025/09/27]`** ROVER is integrated in [VSLAM-LAB](https://github.com/VSLAM-LAB/VSLAM-LAB) framework.

## Getting Started
The only required software is [Docker](https://www.docker.com/). Each SLAM method comes with its own Docker container, making setup straightforward. We recommend using VSCode with the Docker extension for an enhanced development experience. Additionally, we provide a Docker container with tools for evaluating and handling the ROVER dataset.

When running the Dockerfiles, the first step is to navigate to the directory where the dataset is stored, as it will be mounted inside the Docker container.
