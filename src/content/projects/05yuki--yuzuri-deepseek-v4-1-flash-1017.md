---
repo: "05yuki/yuzuri-deepseek-v4.1-flash-1017"
name: "yuzuri-deepseek-v4.1-flash-1017"
description: "DeepSeek-V4.1-Flash-1017 and 1214 on SGLang + KTransformers + Yuzuri: six model patches, the rest from Yuzuri's hooks"
readmeQualityOk: true
url: "https://github.com/05yuki/yuzuri-deepseek-v4.1-flash-1017"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [61, 25]
stars: 10
forks: 1
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-18T00:13:09Z"
lastCommitAt: "2026-12-28T13:51:56Z"
lastReleaseAt: "2026-12-01T06:38:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 52
maintainers: ["05yuki"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb84b03b38086c2427e70ca72e6a9284ab2bfe2d71b8044b52737ed145f1dc70/05yuki/yuzuri-deepseek-v4.1-flash-1017"
---

# DeepSeek-V4.1-Flash-1017 and 1214 on one or two 16 GB GPUs

Run [DeepSeek-V4.1-Flash-1017](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017) or [DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) locally with SGLang, KTransformers and Yuzuri.
The server exposes an OpenAI-compatible API and supports a context of 1,048,576 tokens.

[Requirements](#requirements) · [Quick start](#quick-start) · [Documentation](#documents)

## Results

The December 5, 2026 reports cover one request at a time on two EPYC 7452 CPUs, 499 GiB of RAM and one or two RTX 5070 Ti cards (16 GB each, PCIe 4.0 x16).
The checkpoint was on a WD Blue SN5100 2 TB NVMe drive.

**Measured versions:** recipe `092f175`, SGLang `ab8a0456` and Yuzuri `dfeacb8-dirty` (local changes).
The current recipe pins [05yuki/yuzuri](https://github.com/05yuki/yuzuri) at `b786fae` by default (override with `YUZURI_REF=main`).
See [software versions](https://github.com/05yuki/yuzuri-deepseek-v4.1-flash-1017/blob/HEAD/docs/requirements.md#software) and the individual reports below.
