---
repo: "vowstar/ditdah-a1"
name: "ditdah-a1"
description: "64-bit scalar RISC-V application processor design targeting dual issue and coherent multiprocessing."
readmeQualityOk: true
url: "https://github.com/vowstar/ditdah-a1"
language: "Python"
languages: ["Python", "Scala"]
languagePcts: [57, 35]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-13T05:47:33Z"
lastCommitAt: "2026-12-13T19:20:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 39
maintainers: ["vowstar"]
openGraphImageUrl: "https://opengraph.githubassets.com/1367efdfc28a6b276b68d040d053947231e68b47d03e827cf124bc835d287345/vowstar/ditdah-a1"
---

# DitDah-A1

DitDah-A1 is a configurable 64-bit RISC-V processor with up to sixteen coherent harts.
It uses an eight-stage, in-order pipeline with one to three issue lanes.

## Architecture

## Features

| Component | Current implementation |
| --- | --- |
| ISA | RV64I/Zicsr/Zifencei with optional M/A/C/F/D, Zba/b/c/s, Zfh/Zfbfmin/Zfa, Zicond/Zimop/Zcb/Zcmop, Zawrs, Zicbo*, and RVV 1.0 (V, Zvfh/min, Zvfbfmin/wma, Zvbb, Zvkt) |
| Execution | 1–3 issue in-order scalar core (FBTB/TAGE/RAS, RVC wide fetch, 0/4/8-entry STLF store buffer); optional chained RVV 1.0 (VLEN 128–2048, DLEN 64–2048, ELEN=64) |
| Privilege | M, optional M/U, M/S/U, H (HS/VS/VU), Smrnmi, Sstc, Sscofpmf (17 HPM events); Bare, Sv39, Sv48 (default max), Svade, Sv39x4/Sv48x4 with I/D TLB and L2 STLB |
| Protection | 0, 16, or 32 PMP entries per hart (including internal memory and device paths); optional SECDED cache ECC, RERI 1.0, and per-hart reset fence |
| Memory | Private L1I/L1D (MOESI WB/WA, 1–4 MSHRs), 1–4H ClusterCrossbar + 4-bank L2 (optional stride prefetcher), optional 2×2 ClusterRing + HomeNode directory and L3 |
