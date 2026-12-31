---
repo: "spiraldb/t4"
name: "t4"
description: "t4 is a local, embedded, high-performance object store cache."
readmeQualityOk: true
url: "https://github.com/spiraldb/t4"
homepage: "https://spiraldb.github.io/t4/"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 127
forks: 8
openIssues: 2
closedIssues: 20
watchers: 0
contributors: 13
recentReleases: 2
createdAt: "2026-02-26T01:23:03Z"
lastCommitAt: "2026-12-31T11:13:56Z"
lastReleaseAt: "2026-12-25T01:03:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 44
maintainers: ["lwwmanning"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce3c1ed56ebac13b30c563a5b7359d7a9d1f794ddc5c37cc40591c66f3a8f40a/spiraldb/t4"
---

# `t4`

`t4` is a fast object store downloader and cache built to saturate both your NIC on cache misses and your local NVMe drives on cache hits.

- **Saturates memory and multi-NVMe disk tiers:** Exclusive 1 MiB block tiers with zero-copy single-block memory hits (~235 ns at 1 MiB on bare-metal ARM64, [baselines](https://github.com/spiraldb/t4/blob/HEAD/bench/baselines/README.md)), direct-to-output `O_DIRECT` disk reads, and round-robin striping over Linux `io_uring` (47.8 GiB/s across 12 NVMe drives from one I/O worker, [doc/04](https://github.com/spiraldb/t4/blob/HEAD/doc/04-multi-device.md)).
- **Cuts tail latency on noisy object stores:** Automatic request coalescing, range splitting, queued-GET merging, p90 straggler racing (with `.with_sleep(...)`), and opt-in Parquet/Vortex footer racing.
- **Survives restarts and scales across processes:** Boot-scoped persistence log with online compaction (~2 ms warm restarts on bare-metal NVMe across clean shutdowns and `SIGKILL`, [baselines](https://github.com/spiraldb/t4/blob/HEAD/bench/baselines/README.md)), optional write-through caching, and zero-daemon Unix multiprocess sharing over shared memory.
