---
repo: "Slamtec/py_aurora_remote"
name: "py_aurora_remote"
description: "Slamtec Aurora Remote SDK in Python"
readmeQualityOk: true
url: "https://github.com/Slamtec/py_aurora_remote"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [94]
stars: 5
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-06-05T02:54:37Z"
lastCommitAt: "2026-12-16T09:08:44Z"
lastReleaseAt: "2026-03-06T07:57:49Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 80
undervaluedScore: 45
maintainers: ["cheaven"]
openGraphImageUrl: "https://opengraph.githubassets.com/499ebb14bb573661876bd84f4e4d618b7e92af3a855804d1eaf805c88f257231/Slamtec/py_aurora_remote"
---

# SLAMTEC Aurora Remote SDK in Python

[English](https://github.com/Slamtec/py_aurora_remote/blob/HEAD/README.md) | [中文](https://github.com/Slamtec/py_aurora_remote/blob/HEAD/README.zh-CN.md) | [📖 API Documentation](https://github.com/Slamtec/py_aurora_remote/blob/HEAD/docs/index.md) | [📓 Interactive Tutorials](https://github.com/Slamtec/py_aurora_remote/blob/HEAD/notebooks/README.md)

This is a Python implementation of the SLAMTEC Aurora Remote SDK which is based on the Aurora SDK for C++. It provides comprehensive Python bindings for Aurora's 3D SLAM device including pose tracking, camera preview, LiDAR scanning, semantic segmentation, and advanced mapping capabilities.

## Python SDK 2.2.0

Use the [C++ SDK 2.2.0-rtm snapshot](https://github.com/Slamtec/aurora_remote_sdk_demo/tree/ff2f91e0b4ec73af2a23025159b93a88b48977b3/aurora_remote_public). Run `git submodule update --init --recursive` after upgrading a checkout. A source archive that includes `cpp_sdk/aurora_remote_public` is ready to use. Install only the wheel matching the Python host OS and architecture. Tracking and depth configuration layouts changed, so replace any 2.1.1 native binaries.
