---
repo: "timocafe/vli"
name: "vli"
description: "tiny large integer library, just faster than GMP ^_^"
readmeQualityOk: true
url: "https://github.com/timocafe/vli"
language: "C++"
languages: ["C++"]
languagePcts: [96]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2015-02-06T11:26:24Z"
lastCommitAt: "2026-12-27T16:46:17Z"
lastReleaseAt: "2018-02-09T18:26:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 38
maintainers: ["timocafe"]
openGraphImageUrl: "https://opengraph.githubassets.com/1efe33b921c23bd14022c033655f23a55e8e73ca32dde0a8e06091ee81001dd5/timocafe/vli"
---

# Very Large Integer
VLI is a C++ library for fixed-width arithmetic (128 to 512-bit) and symbolic polynomial computations.
It uses stack-allocated integer limbs and friendly arithmetic kernels. CPU builds use a portable
64-bit implementation on x86-64 and Apple ARM64. The optional GPU implementation uses CUDA or Apple
Metal for supported polynomial inner products.

Contrary to the well know GMP, VLI does not adjust the bit precision during the execution time. 
VLI can give a great improvement of the performance, as the dynamic size poses a significant overhead 
and much more optimized implementations are possible with fixed size.

## Container Builds

Linux/Docker:

```bash
./scripts/build-docker.sh
```

Apple Container:

```bash
./scripts/build-apple-container.sh
```

Apple Container runs Linux workloads on macOS and cannot build or execute Apple Metal. Use a native macOS build for Metal. Docker and Apple Container builds use a CPU-only Linux configuration.

The scripts report a clear error if the corresponding runtime is not installed.

## Installing VLI

Requirements:
