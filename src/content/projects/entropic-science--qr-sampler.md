---
repo: "Entropic-Science/qr-sampler"
name: "qr-sampler"
description: "Integrate any source of randomness into LLM token sampling. Easily create new profiles for inference engines, entropy sources, sampling methods, or \"consciousness signal amplification algorithms\" for use in machine consciousness research."
readmeQualityOk: true
url: "https://github.com/Entropic-Science/qr-sampler"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["entropy", "grpc", "llm-inference", "qrng"]
stars: 35
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-07T13:27:28Z"
lastCommitAt: "2026-12-12T18:46:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 23
maintainers: ["alchemystack"]
openGraphImageUrl: "https://opengraph.githubassets.com/537f198a22fdf6b32f3e18b21eaaf3444cb28649358608fb2720e95d824cf22a/Entropic-Science/qr-sampler"
---

# qr-sampler

**Plug any randomness source into LLM token sampling.**

qr-sampler is an engine-agnostic framework that replaces standard pseudorandom token sampling with entropy from external sources — quantum random number generators (QRNGs), processor timing jitter, hardware noise, or any source you connect via gRPC or Python plugin. The core sampling pipeline has zero inference-engine dependencies; thin engine adapters integrate it with [vLLM](https://github.com/vllm-project/vllm), [vLLM-Metal](https://github.com/vllm-project/vllm-metal), or any engine that supports logits processing.

```bash
git clone https://github.com/Entropic-Science/qr-sampler.git
cd qr-sampler
pip install -e ".[cli]"
```

---

## Why qr-sampler?

Standard LLM inference uses pseudorandom number generators (PRNGs) for token sampling. PRNGs are deterministic — given the same seed, they produce the same output every time. qr-sampler replaces this with *true* randomness from physical processes:
