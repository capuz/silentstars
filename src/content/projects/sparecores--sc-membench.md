---
repo: "SpareCores/sc-membench"
name: "sc-membench"
description: "Modern Memory Bandwidth and Latency Benchmarks"
readmeQualityOk: true
url: "https://github.com/SpareCores/sc-membench"
language: "C"
languages: ["C"]
languagePcts: [85]
topics: ["benchmark", "memory-bandwidth", "memory-latency"]
stars: 22
forks: 3
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-01-02T20:48:38Z"
lastCommitAt: "2026-12-29T14:36:15Z"
lastReleaseAt: "2026-02-27T14:17:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 56
maintainers: ["adam-toth-at-spare-cores", "daroczig", "MrAnno"]
openGraphImageUrl: "https://opengraph.githubassets.com/23378774dad4cdd1b8123940c73962984aa69a57b0eecf4ce5e8563d9ccde7b2/SpareCores/sc-membench"
---

# membench

This benchmark measures memory bandwidth and latency on cloud servers with
`membench`, a C tool that the Spare Cores team wrote with OpenMP. It sweeps
per-thread buffer sizes derived from the detected CPU cache sizes (L1d, L2, and
L3), from half the L1d cache to four times the L3 cache, so the results trace
each cache level and RAM.

At each size, it reports the aggregate read, write, and copy bandwidth of all
CPUs and the latency of a single thread that chases pointers through the buffer
in random order, as one CSV row per size and operation. Each thread's buffer
is allocated on the NUMA (Non-Uniform Memory Access) node of the CPU the thread
is on at that moment, but in a default run the threads are not bound, so the
buffers are not guaranteed to stay local. It does not measure cross-NUMA access
separately, per-thread or per-node bandwidth, or GPU memory, which
[`nvbandwidth`](https://github.com/SpareCores/sc-images/tree/main/images/nvbandwidth)
measures.
