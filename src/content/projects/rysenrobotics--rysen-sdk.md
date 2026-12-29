---
repo: "RysenRobotics/rysen-sdk"
name: "rysen-sdk"
description: "Rysen SDK: Provides library files for both x86_64 and aarch64 architectures, and demonstrates how to use the Rysen SDK interfaces via C++, Python, and ROS2."
readmeQualityOk: true
url: "https://github.com/RysenRobotics/rysen-sdk"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [54, 42]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-15T10:56:06Z"
lastCommitAt: "2026-12-29T07:50:15Z"
lastReleaseAt: "2026-06-08T09:09:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 17
maintainers: ["su-0226", "rysen-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d545c348a8100c99e756f3a092e4f69f0c2745a9a64d2b8a5d8f8b6c7a53d3db/RysenRobotics/rysen-sdk"
---

# 🦾 Rysen ApexHand SDK

Fixed-action examples (OK, grasp, grip, three-finger pinch, and continuous turning)
are available in C++ and Python. See [fixed-action examples](https://github.com/RysenRobotics/rysen-sdk/blob/HEAD/FIXED_ACTIONS.md).

This repository provides library files for Rysen ApexHand (including x86_64 and aarch64 architectures) as well as operation examples using C++, Python, and ROS2, demonstrating how to use the SDK's APIs.

> 🚨 **Important Note on Default IP Addresses (Must Read)**：
> * **Right Hand**: `192.168.0.103`
> * **Left Hand**: `192.168.0.102`
>
> *The general examples below use the **Right Hand (`192.168.0.103`)** by default; the fixed-action examples are for the **left hand**. If you purchased the Left Hand, replace the corresponding IP with `192.168.0.102` when running test commands.*
