---
repo: "fl4p/kikit-packer"
name: "kikit-packer"
description: "Find minimum area packing for multiple KiCad PCBs"
readmeQualityOk: true
url: "https://github.com/fl4p/kikit-packer"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 10
forks: 5
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-02-04T14:15:52Z"
lastCommitAt: "2026-12-01T09:08:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 59
maintainers: ["fl4p", "blaggacao", "jacksondean17"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5a671cf2e9b919d6b13ed60bc5a03e1fa95f2680102d2346bf2334692e3759a/fl4p/kikit-packer"
---

# KiKit Packer

Merge multiple boards into a single file (panel) with minimum area to reduce costs when ordering with your PCB manufacturer.

* Works with rectangular shaped boards
* based on [rectangle-packer](https://github.com/Penlect/rectangle-packer)
* finds maximum density packing by offset and 90° rotation
* applies penalty for rotation (prefer layouts with least rotated area)

## Example Output

Input: 2x MCU head + 5x PSU for [Fugu2](https://github.com/fl4p/Fugu2) solar charger. Please ignore
the [vcuts](https://github.com/fl4p/kikit-packer/issues/1) here.

## Setup

You need to have KiCad with [KiKit](https://yaqwsx.github.io/KiKit/latest/installation/intro/) plugin installed.

Clone this repository into a folder (e.g. `~/dev/`)

```
git clone https://github.com/fl4p/kikit-packer
cd kikit-packer
```

Then install the requirements, according to one of the following sections for macOS, Linux and Windows:

### Install dependencies (macOS)

Create a new virtual environment based on the KiCad one and install requirements:
