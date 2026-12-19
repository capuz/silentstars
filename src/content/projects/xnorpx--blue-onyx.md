---
repo: "xnorpx/blue-onyx"
name: "blue-onyx"
description: "Object detection service"
readmeQualityOk: true
url: "https://github.com/xnorpx/blue-onyx"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [62, 23]
stars: 150
forks: 17
openIssues: 25
closedIssues: 57
watchers: 11
contributors: 6
recentReleases: 0
createdAt: "2024-11-27T16:42:36Z"
lastCommitAt: "2026-12-19T16:46:40Z"
lastReleaseAt: "2025-09-19T04:53:02Z"
status: "thriving"
tags: ["needs_contributors", "funded", "community_hub"]
healthScore: 68
undervaluedScore: 22
maintainers: ["dependabot[bot]", "xnorpx", "asp24"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2911cb2965d39732c6395c1e2d718572ab1fb60cbdda47b9ef92a8b5c5565e7/xnorpx/blue-onyx"
fundingLinks: ["KO_FI:https://ko-fi.com/xnorpx"]
discussionCount: 44
---

# Object Detection Service

Object detection service written in Rust with Onnx inference engine.
Supports Blue Iris and Agent DVR.

## TL;DR

Current features:

| Feature                                     | Windows x86_64 | Linux x86_64 | macOS arm64 |
|---------------------------------------------|:--------------:|:------------:|:-----------:|
| RT-DETR-V2 ONNX Models                      | 🟢             | 🟢           | 🟢          |
| Yolo 5 ONNX Models (including custom)       | 🟢             | 🟢           | 🟢          |
| Run as a service                            | 🟢             | ❌           | ❌          |
| Docker image                                | ❌             | 🟢           | ❌          |
| CPU Inference                               | 🟢             | 🟢           | 🟢          |
| Apple GPU / Neural Engine Inference         | ❌             | ❌           | 🟢          |
| AMD GPU Inference                           | 🟢             | ❌           | ❌          |
| Intel GPU Inference                         | 🟢             | 🟢 OpenVINO  | ❌          |
| Nvidia GPU Inference                        | 🟢             | 🟢 CUDA      | ❌          |
