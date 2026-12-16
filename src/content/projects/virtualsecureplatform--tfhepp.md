---
repo: "virtualsecureplatform/TFHEpp"
name: "TFHEpp"
description: "Pure C++ Ver. of TFHE."
readmeQualityOk: true
url: "https://github.com/virtualsecureplatform/TFHEpp"
language: "C++"
languages: ["C++"]
languagePcts: [96]
topics: ["cpp", "cryptography", "privacy", "homomorphic-encryption", "homomorphic-encryption-library", "fhe", "tfhe"]
stars: 113
forks: 21
openIssues: 1
closedIssues: 10
watchers: 9
contributors: 6
recentReleases: 0
createdAt: "2019-12-31T11:21:21Z"
lastCommitAt: "2026-12-16T13:57:02Z"
lastReleaseAt: "2025-09-14T17:02:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 46
maintainers: ["nindanaoto"]
openGraphImageUrl: "https://opengraph.githubassets.com/661d0653b0f720e649ea8b226f72ef432c7fb8baff1fdc1d6b6c8f496336dc7e/virtualsecureplatform/TFHEpp"
---

# TFHEpp
TFHEpp is a full scratched pure C++ version of TFHE. TFHEpp is slightly(about 10%) faster than the original [TFHE implementation](https://github.com/tfhe/tfhe). In addition to that, THFEpp supports [Circuit Bootstrapping](https://eprint.iacr.org/2018/421), [Programable Boootstrapping many LUT](https://eprint.iacr.org/2021/729), Partial Key([Klemsa's version](https://eprint.iacr.org/2021/634), [Zama's version](https://eprint.iacr.org/2023/979) . Named as subset key in the code), [Modified Chen's Packing](https://eprint.iacr.org/2024/1318) (We call it as annihilate key switching in our code), [mean compensation in rounding noises](https://eprint.iacr.org/2025/809), [Double Decomposition](https://eprint.iacr.org/2023/771) (bivariate polynomial representation) with 128-bit Torus support, and block-binary key parameters and block-binary blind rotation based on ["Faster TFHE Bootstrapping with Block Binary Keys"](https://eprint.iacr.org/2023/958).
We also include partial support for B/FV, written in include/bfv/bfv++.hpp.
