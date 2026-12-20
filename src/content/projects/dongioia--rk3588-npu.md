---
repo: "dongioia/rk3588-npu"
name: "rk3588-npu"
description: "RK3588 NPU on mainline Linux: local LLM inference, work in progress"
readmeQualityOk: true
url: "https://github.com/dongioia/rk3588-npu"
language: "C++"
languages: ["C++", "Rust"]
languagePcts: [50, 28]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-11T17:14:10Z"
lastCommitAt: "2026-12-20T14:52:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["dongioia"]
openGraphImageUrl: "https://opengraph.githubassets.com/147b314d2c3313861b9e2ced5fd1c881717acd096996cfd15d7fc03d25e1e1c3/dongioia/rk3588-npu"
---

# rk3588-npu

I run local language models on a ROCK 5B+ (RK3588). I use the
[Rocket driver](https://github.com/dongioia/rk3588-npu/blob/HEAD/kernel/STATUS.md) directly for the NPU. My test
build uses Linux v7.4-rc4 with [18 patches](https://github.com/dongioia/rk3588-npu/blob/HEAD/kernel/README.md).
I still need to reproduce these results on a second RK3588 board
and on an unmodified kernel.

## T5.35 · Moving half the down columns to Mali

I [split 31 down projections](https://github.com/dongioia/rk3588-npu/blob/HEAD/engine/src/engine/native/bonsai/DOWN9.md)
on the full Bonsai 9B Q2_0 graph. I used my ROCK 5B+ running S104-P,
four A76s at 2.4 GHz and Mali-G610 at 1 GHz. Rocket stayed unloaded.
Both paths keep half the eligible gate and up columns on Mali.
I ran Porto, Queue, Garden and Chart at 64+16, eight timed pairs.

| Path | Prefill s | Decode s | Forward s | Forward range s | Process CPU s |
| --- | ---: | ---: | ---: | ---: | ---: |
| R · CPU down | 8.2882 | 4.8597 | 13.1479 | 13.1412–13.1589 | 49.1785 |
| D · split down | 7.4301 | 4.8586 | 12.2888 | 12.2456–12.5149 | 44.6214 |
