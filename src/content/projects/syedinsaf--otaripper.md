---
repo: "syedinsaf/otaripper"
name: "otaripper"
description: "Fast, safe, and reliable Android OTA partition extractor"
readmeQualityOk: true
url: "https://github.com/syedinsaf/otaripper"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["android", "cli", "terminal", "aosp", "payload"]
stars: 121
forks: 11
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-11-23T16:36:35Z"
lastCommitAt: "2026-12-08T13:41:24Z"
lastReleaseAt: "2026-05-07T21:55:21Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 44
maintainers: ["syedinsaf", "dependabot[bot]", "ArKT-7"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a034c502a613548eb449dbc032ad6a5d9aea84dad7208aeeb8157badfc4a744/syedinsaf/otaripper"
---

# otaripper

Extract partitions from Android OTA files with cryptographic verification, strong reliability guarantees, and high-performance execution.

[Download](https://github.com/syedinsaf/otaripper/releases) •
[Quick Start](#quick-start) •
[Build Guide](#building-from-source) •
[Technical Details](https://github.com/syedinsaf/otaripper/blob/HEAD/TECHNICAL.md)

---

## Table of Contents

* [Overview](#overview)
* [Feature Comparison](#feature-comparison)
* [Performance](#performance)
* [Quick Start](#quick-start)
* [Basic Usage](#basic-usage)
* [Cleanup](#cleanup)
* [Command Options](#command-options)
* [Building from Source](#building-from-source)
* [Contributing](#contributing)
* [Acknowledgments](#acknowledgments)
* [Show Your Support](#show-your-support)
* [License](#license)
* [Disclaimer](#disclaimer)

For in-depth architecture and performance details, see [TECHNICAL.md](https://github.com/syedinsaf/otaripper/blob/HEAD/TECHNICAL.md)

---

## Overview

**otaripper** extracts partitions from Android OTA packages (`payload.bin` or full OTA `.zip` files).

The tool is written in Rust and prioritizes:
