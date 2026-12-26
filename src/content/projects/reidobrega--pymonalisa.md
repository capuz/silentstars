---
repo: "ReiDoBrega/pymonalisa"
name: "pymonalisa"
description: "A Python library to decrypt IQIYI DRM License Ticket using the MonaLisa Content Decryption Module."
readmeQualityOk: true
url: "https://github.com/ReiDoBrega/pymonalisa"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bbts", "cdm", "drm", "iqiyi", "monalisa"]
stars: 27
forks: 22
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-04T18:47:07Z"
lastCommitAt: "2026-12-26T20:46:53Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 32
maintainers: ["ReiDoBrega"]
openGraphImageUrl: "https://opengraph.githubassets.com/058efc74f58d02d23fa1282982d470925526496dfd69d7098d4ebcf32feb7f4a/ReiDoBrega/pymonalisa"
---

# pymonalisa

A Python library and command-line tool to decrypt MonaLisa DRM license tickets using MonaLisa Content Decryption Module.

## Installation

```shell
pip install pymonalisa
```

Or run directly from a checkout:

```shell
python -m pymonalisa --help
```

## Devices

MonaLisa uses separate device files for each LicenseVersion:

- `MLD5` — LicenseVersion 5
- `MLD3` — LicenseVersion 3

A device file contains only the material needed by its LicenseVersion:

| LicenseVersion | Device fields | Ticket fields |
| --- | --- | --- |
| 5 | `n`, `d = d1 * (t0 + d2)` | `primary_block` (128 B), `aes_block` (48 B) |
| 3 | `mask` | `primary_block` (32 B), `aes_block` (48 B) |

Create a device with built-in profile metadata:

```shell
# LicenseVersion 5 (android-tv)
python -m pymonalisa create-device -l 5 -t android-tv --modulus "<hex n>" --exponent "<hex d>" -o LV5 --force

# LicenseVersion 5 (android-phone)
python -m pymonalisa create-device -l 5 -t android-phone --modulus "<hex n>" --exponent "<hex d>" -o LV5 --force

# LicenseVersion 3 (android-phone)
python -m pymonalisa create-device -l 3 -t android-phone --mask "<hex mask>" -o LV3 --force
```

Inspect a device:
