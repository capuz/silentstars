---
repo: "christopherowen/spark-ds41f"
name: "spark-ds41f"
description: "Reproducible Docker/vLLM deployment, tuning, and benchmarks for DeepSeek V4.1 Flash on a switchless three-node or four-node DGX Spark fabric."
readmeQualityOk: true
url: "https://github.com/christopherowen/spark-ds41f"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["deepseek", "dgx-spark", "distributed-inference", "docker", "roce", "vllm"]
stars: 380
forks: 97
openIssues: 39
closedIssues: 37
watchers: 7
contributors: 17
recentReleases: 10
createdAt: "2026-09-20T08:58:33Z"
lastCommitAt: "2026-12-12T18:48:23Z"
lastReleaseAt: "2026-12-09T06:40:57Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 27
maintainers: ["christopherowen"]
openGraphImageUrl: "https://opengraph.githubassets.com/8734c607d348596c41e598e4a3bdab8e29035477139a7f858eecfdaadde4999d/christopherowen/spark-ds41f"
---

# spark-ds41f

**DeepSeek V4.1 Flash on DGX Sparks. No switch required.\***

A reproducible deployment of DeepSeek-V4.1-Flash-1017 across one to eight DGX Sparks:
the Docker/vLLM build, the tuning, and every benchmark behind it. The site,
[switchle.ss](https://switchle.ss), is rendered from this repository's manifests.

- **Native weights.** DeepSeek's checkpoint, unchanged: the published FP8/FP4/BF16 weights
  and tokenizer, loaded directly. Nothing is re-quantized.
- **Correct first.** DeepSeek's reference arithmetic term for term, temperature-0 outputs
  that do not depend on the batch, and a determinism gate and release tests that every
  promotion passes ([docs/testing.md](https://github.com/christopherowen/spark-ds41f/blob/HEAD/docs/testing.md)).
- **Then fast.** Every speed-up lands as a measured experiment against the release before
  it, and the unfavourable runs are kept ([docs/methodology.md](https://github.com/christopherowen/spark-ds41f/blob/HEAD/docs/methodology.md)).
