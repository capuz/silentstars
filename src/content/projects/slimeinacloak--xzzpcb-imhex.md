---
repo: "slimeinacloak/XZZPCB-ImHex"
name: "XZZPCB-ImHex"
description: "XZZPCB file format reader using ImHex"
readmeQualityOk: true
url: "https://github.com/slimeinacloak/XZZPCB-ImHex"
homepage: "https://slimeinacloak.github.io/XZZPCB-ImHex/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [66, 30]
stars: 68
forks: 12
openIssues: 0
closedIssues: 2
watchers: 7
contributors: 2
recentReleases: 0
createdAt: "2024-11-24T05:40:33Z"
lastCommitAt: "2026-12-29T11:26:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 32
maintainers: ["slimeinacloak"]
openGraphImageUrl: "https://opengraph.githubassets.com/22d77d762ce5d4d922d7b6ca1d312a0475b15a29b6c5d23eb3c04ab008b28368/slimeinacloak/XZZPCB-ImHex"
---

# XZZPCB Boardviewer and Decoding

## Boardviewer

https://slimeinacloak.github.io/XZZPCB-ImHex/

Supports net view, trace layers if the board has them, diode readings

My repair server for the latest XZZ files and more :) https://discord.gg/TWU4vJwyht

Support my future efforts to make repair tools and info free and open in the future :3 https://slimeinacloak.github.io/crypto

## ImHex

XZZPCB file format reader using ImHex ([WerWolv/ImHex](https://github.com/WerWolv/ImHex))

With help from Paul Daniels ([@inflex](https://github.com/inflex)), Muerto ([@MuertoGB](https://github.com/MuertoGB)), and more

(Decryption not necessary to open in my OBV fork, only used to examine the file structure in ImHex) 

## BVR converter

`xzz_to_bvr.py` converts an XZZPCB `.pcb` file into a BVR3 (`BVRAW_FORMAT_3`) boardview that opens in OpenBoardView and FlexBV.

```
python3 xzz_to_bvr.py board.pcb [board.bvr]
```

It needs `pycryptodome` and sits next to `obdata.py`, which it uses for decryption and the diode reading / voltage metadata.
