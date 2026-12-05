---
repo: "daimonionnn/amd-r9700-vllm-and-tuning-toolkit"
name: "amd-r9700-vllm-and-tuning-toolkit"
description: "AMD Radeon 9700 AI PRO RDNA multi GPU Tools for llm/vLLM inference, tuning, overclocking, undervolting and LLM models benchmarking"
readmeQualityOk: true
url: "https://github.com/daimonionnn/amd-r9700-vllm-and-tuning-toolkit"
language: "Shell"
languages: ["Shell"]
languagePcts: [83]
topics: ["amd", "amd-radeon", "radeon", "rdna4", "tensorparallel", "vllm", "gfx1201", "rocm", "linux", "ubuntu"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-23T01:52:03Z"
lastCommitAt: "2026-12-05T19:37:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 11
maintainers: ["daimonionnn"]
openGraphImageUrl: "https://opengraph.githubassets.com/cba0e32e653c4f367c01c7f9fb4c70c48af3a09b2e9e6b05f8afc694ebb0ba1e/daimonionnn/amd-r9700-vllm-and-tuning-toolkit"
---

# AMD Radeon 9700 AI PRO RDNA vLLM Tuning Toolkit

## Project status

**Active again, with two cards (2026-12).** A second Gigabyte Radeon AI PRO R9700 was bought
to replace the one that was sold, so the rig is back to a pair:

| Card | Memory / VBIOS | Slot | Tuning |
|:--|:--|:--|:--|
| `0000:05:00.0` (the serviced card) | Samsung / F40 | CPU, PCIe 5.0 x8 | −120 mV, memory 1400 MHz |
| `0000:88:00.0` (new, Dec 2026) | Samsung / F40 | chipset, PCIe 4.0 x4 | −120 mV, memory 1400 MHz |

Both cards share the box with an RTX PRO 6000. The first workload on the new pair is the
[Radiance](https://github.com/daimonionnn/amd-r9700-vllm-and-tuning-toolkit/blob/HEAD/radiance/README.md) engine, serving Qwen3.8-Flash-Next and DeepSeek-V4.1-Flash
(vision) with tensor parallelism plus experts in system RAM.

The chipset x4 slot is temporary. Peer-to-peer does not work across it, and it is the
bottleneck whenever experts stream from RAM. Both cards are due to move to x8/x8 on PCIe 5.0
CPU lanes; that test is next in [docs/TODO.md](https://github.com/daimonionnn/amd-r9700-vllm-and-tuning-toolkit/blob/HEAD/docs/TODO.md).

**History.**
