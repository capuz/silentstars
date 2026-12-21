---
repo: "bcomnes/raspi-packer"
name: "raspi-packer"
description: "Build and bootstrap ARM images that are pre-configured and ready to flash!"
readmeQualityOk: true
url: "https://github.com/bcomnes/raspi-packer"
language: "Shell"
languages: ["Shell"]
languagePcts: [97]
topics: ["arm", "packer", "raspberry-pi"]
stars: 23
forks: 17
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2019-01-06T23:34:45Z"
lastCommitAt: "2026-12-21T19:49:55Z"
status: "archived"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 73
undervaluedScore: 43
maintainers: ["bcomnes", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/164354867/a7f61659-0aef-48d1-903b-83c69ed73ebc"
---

# raspi-packer

> **Warning**
>
> This repository is deprecated.
> Use [`imgbuild`](https://github.com/bcomnes/imgbuild) to build and customize Linux disk images on macOS or Linux.
> See [`brets-os-images`](https://github.com/bcomnes/brets-os-images) for my current image configurations and build workflows.

Build various configurations of [Arch Linux Arm](https://archlinuxarm.org) in a GitHub action using [packer](https://www.packer.io) and [mkaczanowski/packer-builder-arm](https://github.com/mkaczanowski/packer-builder-arm) into an ISO that you can flash with [Raspberry Pi Imager](https://www.raspberrypi.com/software/).

Includes a [bootstrap](https://github.com/bcomnes/raspi-packer/blob/HEAD/boostrap.sh) script that lets you customize the image, and include first run utilities for resizing partitions or doing other first run activities. 

## Why?

Bootstrapping arch arm is non-trivial and tedious. This lets you automate away the most tedious portions of the process. Its still slow but once its working can save a lot of time (like all automation).
