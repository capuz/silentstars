---
repo: "chen2940/Skyward_rapheal"
name: "Skyward_rapheal"
description: "Skyward Recovery port for Redmi K20 Pro / Mi 9T Pro (raphael / raphaels)"
readmeQualityOk: true
url: "https://github.com/chen2940/Skyward_rapheal"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-11-25T08:46:40Z"
lastCommitAt: "2026-12-15T10:05:04Z"
lastReleaseAt: "2026-12-14T11:10:41Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 61
maintainers: ["kirklin", "chen2940", "CGl123"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1f28fb9b18be42b63878e342981be36d811a4bbb05d7ea71455316b04c695e5/chen2940/Skyward_rapheal"
---

# Skyward Recovery for Redmi K20 Pro

English | [简体中文](https://github.com/chen2940/Skyward_rapheal/blob/HEAD/README.zh-CN.md)

This port of [Skyward Recovery](https://github.com/kirklin/skyward) brings the Rust-based recovery to the **Redmi K20 Pro (`raphael`)**. One image detects both stock static and retrofit dynamic partition layouts. Installing or updating the recovery does not convert the layout.

**[Download from GitHub Releases](https://github.com/chen2940/Skyward_rapheal/releases)** · [User guide (中文)](https://github.com/chen2940/Skyward_rapheal/blob/HEAD/docs/raphael.md) · [Build and release](https://github.com/chen2940/Skyward_rapheal/blob/HEAD/docs/build.md)

## Install or update

1. Confirm that the device is `raphael`, unlock the bootloader, and back up important data off the phone. Use the package from this repository; check the release notes before installing a test build.
2. Verify the ZIP against the release's `SHA256SUMS`, then extract its `.img`. In Bootloader Fastboot, flash the extracted image to `recovery` (replace `recovery.img` with its actual filename):

   ```sh
   fastboot flash recovery recovery.img
   ```
