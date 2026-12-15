---
repo: "emexlab/eBoot"
name: "eBoot"
description: "eBoot is the cryptographic end to end bootloader for emex64"
readmeQualityOk: true
url: "https://github.com/emexlab/eBoot"
language: "C"
languages: ["C"]
languagePcts: [95]
stars: 25
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-11-25T12:59:09Z"
lastCommitAt: "2026-12-15T15:08:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 36
maintainers: ["mach-port-t"]
openGraphImageUrl: "https://opengraph.githubassets.com/b296945ac7d393becf920927f4aa83467e655ade56f7c7a0393d258bc2733ba2/emexlab/eBoot"
---

# eBoot

## Introduction
eBoot is a bootloader inspired by Apple's iBoot using the same images and conventions iBoot does, just that this is completely open source and accessible and transparent unlike iBoot. eBoot is specifically made to run on emex64 as of now, since this is the CPU architecture we obviously are pushing, because we made that one.

eBoot initially was based on emexFirmware and SecureROM's source was separate from eBoot's and now SecureROM's source and eBoot's source are the same source(So just like Apple's SecureROM, ours is a stripped down version of eBoot instead of a stripped down version of iBoot). eBoot surpassed emexFirmware obviously. Originally emexFirmware was written in emex64 assembly entirely, later it was rewritten in C and now it is the precessor of eBoot, some of eBoot's code is still the same as in emexFirmware. If you see some API duplication's that is because some SecureROM source is not yet the same with one convention of eBoot.
