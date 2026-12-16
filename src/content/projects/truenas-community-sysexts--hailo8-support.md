---
repo: "truenas-community-sysexts/hailo8-support"
name: "hailo8-support"
description: "Hailo-8 AI accelerator sysext driver package for TrueNAS SCALE"
readmeQualityOk: true
url: "https://github.com/truenas-community-sysexts/hailo8-support"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [56, 44]
stars: 13
forks: 2
openIssues: 3
closedIssues: 42
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-03-08T06:36:31Z"
lastCommitAt: "2026-12-16T02:07:43Z"
lastReleaseAt: "2026-09-19T18:26:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 67
maintainers: ["andretakagi", "scyto", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bbde8fcba1076c1bf6dcc91cbc9f9951f70d5173cb7116cb09e605e986de787d/truenas-community-sysexts/hailo8-support"
discussionCount: 4
---

# Hailo-8 AI Accelerator Sysext for TrueNAS

A systemd-sysext package that adds [Hailo-8](https://hailo.ai/) AI accelerator support to TrueNAS. Primarily useful for running [Frigate NVR](https://frigate.video/) with hardware-accelerated AI object detection.

## Compatibility

| Device | Supported | Notes |
| --- | --- | --- |
| Hailo-8  | Yes | Primary target |
| Hailo-8L | Yes | Same driver / kernel module; Frigate uses the `hailo8l` detector type for both |
| Hailo-10 | No | Lives on `master` of [`hailort-drivers`](https://github.com/hailo-ai/hailort-drivers) (5.x line) - not built by this project |
| Hailo-15 | No | Same - not built by this project |

This sysext builds the `hailo_pci` kernel module from the **`hailo8` branch** of [`hailort-drivers`](https://github.com/hailo-ai/hailort-drivers). The `master` branch tracks a different driver line for Hailo-10 / Hailo-15 that does not support Hailo-8 silicon.
