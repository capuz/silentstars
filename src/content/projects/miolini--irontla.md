---
repo: "miolini/irontla"
name: "irontla"
description: "End-to-end drop-in replacement for TLA+/TLC implemented purely in no_std LLVM IR (.ll)"
readmeQualityOk: true
url: "https://github.com/miolini/irontla"
language: "LLVM"
languages: ["LLVM"]
languagePcts: [96]
stars: 16
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-02T07:41:36Z"
lastCommitAt: "2026-12-17T10:19:03Z"
lastReleaseAt: "2026-12-17T10:19:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 53
maintainers: ["miolini"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9affd496b012a10ec3f36e711e521b481286d6621cbc244a16389e7f6fb4dfd/miolini/irontla"
---

Zero C &bull; Zero Rust &bull; Zero libc &bull; Native CPU AOT &bull; Portable MLIR GPU (Metal, Vulkan, CUDA, ROCm)

---

## Quick Start

Requires LLVM (`llvm-link`, `opt`, `llc`). No C/Rust compiler or JVM required.

```sh
# Build the standalone no_std binary (build/irontla)
make

# Optional: build the portable Vulkan/Metal MLIR GPU runner
make gpu

# Run any TLA+ spec — CPU cores, RAM budget, AOT, disk spill & GPU adapt automatically
./build/irontla -config Spec.cfg Spec.tla
```

---

## Benchmarks

Measured on **Mac mini (`arm64`, Apple M2 Pro 12-Core, 32 GB RAM)** with **exact distinct-state parity**, strictly matching thread count, `-deadlock`, cache state (cold vs. warm), and deduplication tier per row.

### Interleaved 3-Way CPU (`IronTLA v0.18.0` vs. `warpspec 0.4.0` vs. `tlz 0.6.0` + `zig 0.17.1`)

Tools are rotated (`A, B, C`) in 3 interleaved rounds under identical host load (note: host had background load avg `~31` during this session, so absolute times reflect shared CPU while ratios are apples-to-apples).
