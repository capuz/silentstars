---
repo: "halal-beef/hubble"
name: "hubble"
description: "A tool to recover Exynos based devices from a hardbrick where the device falls back to usbdl"
readmeQualityOk: true
url: "https://github.com/halal-beef/hubble"
language: "Python"
languages: ["Python"]
languagePcts: [78]
stars: 45
forks: 21
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 12
recentReleases: 0
createdAt: "2025-03-25T23:06:22Z"
lastCommitAt: "2026-12-01T21:50:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 74
undervaluedScore: 39
maintainers: ["aliysnm", "eyge102", "bavalucket"]
openGraphImageUrl: "https://opengraph.githubassets.com/eda32ed96c494794f1245bf240d9dcf1a4470321818d616ec60c732ba45b58fb/halal-beef/hubble"
---

# Hubble - A USB Recovery Tool for Exynos devices

## Why?

  - Why not?
  - I don't want people to be paying to unbrick their devices

## Environment preparation

### Linux

  - Run ```bash udev_rules.sh``` as root to setup udev rules
  - You can now run the tool.

### Windows

  - Uninstall any existing BootROM Drivers
  - Import the needed certificates by double clicking the ```## Driver Certificate (INSTALL ME FIRST BEFORE THE DRIVER).reg``` file and importing the regkeys
  - Install the ones provided by right clicking the inf and pressing install
  - You can now run the tool.

## How to use

  - Install required python packages via ```pip3 install -r requirements.txt```
  - Run the tool, pointing to your bootloader tar file via ```python3 hubble.py -b <PATH_TO_BL_TAR>```
  - Plug in your bricked phone
  - Let it run it's magic
  - Reflash the stock firmware

## Recovery demo

https://github.com/user-attachments/assets/78ca9dda-04c2-45d3-ad47-5a713086e33e

## Supported Devices

| Symbol | Meaning      |
|:------:|:------------:|
| ✅     | Working     |
| ❌     | Not Working |
