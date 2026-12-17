---
repo: "tabilzad/gpu-unlock-unraid"
name: "gpu-unlock-unraid"
description: "Unraid plugin: unlock the full FP16/BF16 rate of RTX 30 series cards at boot with Zagitta/gpu-unlock"
readmeQualityOk: true
url: "https://github.com/tabilzad/gpu-unlock-unraid"
language: "Shell"
languages: ["Shell", "PHP"]
languagePcts: [59, 23]
topics: ["gpu-unlock", "nvidia", "rtx-3080-ti", "rtx-3090", "unraid", "unraid-plugin"]
stars: 12
forks: 1
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T20:52:12Z"
lastCommitAt: "2026-12-17T05:30:53Z"
lastReleaseAt: "2026-11-03T13:01:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 73
undervaluedScore: 28
maintainers: ["tabilzad"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e63165142e713ce4557c8d98d5e724b5ea287fa5af183fd32b6fb31b9fb8c8e/tabilzad/gpu-unlock-unraid"
---

# GPU Unlock for Unraid

An Unraid plugin that runs [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock)
at boot: the `gpu_unlock` kernel module unlocks the full FP16/BF16 tensor rate
of GeForce RTX 30 series cards (Ampere: RTX 3090, 3080 Ti, 3080, 3070, 3060 ...)
before the NVIDIA driver binds them, and, experimentally as upstream marks it,
of RTX 20 (Turing) and RTX 40 (Ada Lovelace) cards. The driver itself is not
patched.

Status: **0.4.x**, gpu_unlock 2.0.0. Confirmed on real hardware with gpu_unlock
1.0.0 by a user in [#1](https://github.com/tabilzad/gpu-unlock-unraid/issues/1):
Unraid 7.3.4 (kernel 6.18.58) with an RTX 3090, and a second server with an
RTX 3060 (GA104), both unlocked at the first power cycle. An Unraid update that
was already staged on the flash drive at install time had its module fetched in
advance, and the unlock carried over the reboot. The mechanism is the one
reported working in [gpu-unlock#55](https://github.com/Zagitta/gpu-unlock/issues/55).
2.0.0 is the same unlock for Ampere, with the firmware now taken from NVIDIA's
driver installer; Ada is new and unconfirmed here. Please report what happens
on yours.
