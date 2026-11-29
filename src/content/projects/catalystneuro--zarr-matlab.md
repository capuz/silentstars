---
repo: "catalystneuro/zarr-matlab"
name: "zarr-matlab"
description: "Read and write Zarr v3 natively in MATLAB — full codec support (zstd, blosc, gzip, crc32c), sharding, and byte-level interop with zarr-python"
readmeQualityOk: true
url: "https://github.com/catalystneuro/zarr-matlab"
homepage: "https://catalystneuro.github.io/zarr-matlab"
language: "MATLAB"
languages: ["MATLAB"]
languagePcts: [95]
topics: ["array", "compression", "matlab", "scientific-computing", "zarr"]
stars: 5
forks: 1
openIssues: 7
closedIssues: 2
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-01-24T22:24:16Z"
lastCommitAt: "2026-11-29T12:26:55Z"
lastReleaseAt: "2026-07-05T22:04:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 73
maintainers: ["ehennestad", "bendichter"]
openGraphImageUrl: "https://opengraph.githubassets.com/1467cb55e9c68132003ac20a0349bd5c5ce0651aa7fb1665859606d08a5d4354/catalystneuro/zarr-matlab"
---

# zarr-matlab

Read and write **Zarr v3** arrays natively in MATLAB — no Python required.

**📖 Documentation: [catalystneuro.github.io/zarr-matlab](https://catalystneuro.github.io/zarr-matlab/)** — every code example in the docs is executed by the test suite on every commit.

[Zarr](https://zarr.dev) is a chunked, compressed array storage format for
scientific data, designed for cloud storage and parallel I/O. This library
implements the [Zarr v3 specification](https://zarr-specs.readthedocs.io/en/latest/v3/core/index.html)
in pure MATLAB, with byte-level interoperability against
[zarr-python 3](https://zarr.readthedocs.io/) verified in the test suite: data
written by either implementation reads back identically in the other.
