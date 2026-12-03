---
repo: "MapMindAI/EasyDA3"
name: "EasyDA3"
description: "DepthAnything3 test demos"
readmeQualityOk: true
url: "https://github.com/MapMindAI/EasyDA3"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-07T02:17:36Z"
lastCommitAt: "2026-12-03T02:53:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 16
maintainers: ["yeliu-deepmirror"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb554dde0dc17a39959cf54b234dd0370d8e7dfea633513007b4338789778b98/MapMindAI/EasyDA3"
---

# Easy DA3

Python clients for DepthAnything3 (served by Triton): a real-time DA3 SLAM pipeline and an offline COLMAP-posed MVS pipeline.

* Docs: [docs/](https://github.com/MapMindAI/EasyDA3/blob/HEAD/docs/README.md) — [repo structure](https://github.com/MapMindAI/EasyDA3/blob/HEAD/docs/repo_structure.md), [architecture](https://github.com/MapMindAI/EasyDA3/blob/HEAD/docs/architecture.md), [data formats](https://github.com/MapMindAI/EasyDA3/blob/HEAD/docs/data_formats.md), [development](https://github.com/MapMindAI/EasyDA3/blob/HEAD/docs/development.md)
* Agent guide: [AGENTS.md](https://github.com/MapMindAI/EasyDA3/blob/HEAD/AGENTS.md)

# Build environment

```
pip install -r requirement.txt
```

# Run DA3 triton server

Download https://github.com/MapMindAI/EasyTensorRT, and run the server with :

```
./run_server_trt.sh
```

Docker image will be downloaded, onnx model will be transformed to triton plan file.

# DA3 VO

visual odometry using depthanything 3
* optical flow to get keyframes.
* run DA3 for all key frames if new keyframes (half DA3 input images size) added.
* [See detailed read me](https://github.com/MapMindAI/EasyDA3/blob/HEAD/da3_slam/README.md)
