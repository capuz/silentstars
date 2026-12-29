---
repo: "Hebbian-Robotics/mcap-tools"
name: "mcap-tools"
description: "Rust and Python tools for standard MCAP files: grouped writing, ROS 2 and Foxglove message encoding, and camera video export to MP4."
readmeQualityOk: true
url: "https://github.com/Hebbian-Robotics/mcap-tools"
homepage: "https://pypi.org/project/hebbian-mcap/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [55, 35]
topics: ["mcap", "robot-learning", "data-logging", "foxglove", "pyo3", "python", "ros2", "rust", "video-processing"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-13T14:08:00Z"
lastCommitAt: "2026-12-29T08:08:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 61
maintainers: ["kstonekuan", "devin-ai-integration[bot]", "ZiyanZhuang"]
openGraphImageUrl: "https://opengraph.githubassets.com/14493c5f8c3d02e553635ad755437fec11cd2cc1d84d2472955336fb70610e47/Hebbian-Robotics/mcap-tools"
---

# MCAP Tools for Rust and Python

Read indexed MCAP batches, write separate chunk groups for video and telemetry,
encode and decode ROS 2/Foxglove messages, and export camera topics from MCAP to MP4.
The Rust core handles grouped writing, time-windowed reading and frame timing.
Python calls it through PyO3 and uses PyAV to produce MP4 files. Maintained by Hebbian Robotics; this is an independent Foxglove-compatible
project, not an official Foxglove product.

## Install

```sh
uv add 'hebbian-mcap==0.2.3'
```

Prebuilt CPython 3.12+ wheels support Linux (glibc 2.17+, x86_64/aarch64),
macOS (x86_64/aarch64) and Windows (x86_64), without a Rust installation.
Source builds require Rust 1.98+. The Rust crate is available through a pinned
Git dependency and is not published to crates.io; see the
[Rust crate guide](https://github.com/Hebbian-Robotics/mcap-tools/blob/main/crates/mcap-tools/README.md).
