---
repo: "sgl-project/sglang-torchtpu"
name: "sglang-torchtpu"
description: "SGLang's TorchTPU Plugin"
readmeQualityOk: true
url: "https://github.com/sgl-project/sglang-torchtpu"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 100
forks: 72
openIssues: 122
closedIssues: 125
watchers: 4
contributors: 531
recentReleases: 1
createdAt: "2026-05-20T03:37:16Z"
lastCommitAt: "2026-12-10T17:45:05Z"
lastReleaseAt: "2026-10-19T19:30:10Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 84
undervaluedScore: 37
maintainers: ["chandrasekhard2", "lk-chen", "angelayi"]
openGraphImageUrl: "https://opengraph.githubassets.com/8aa341a6fe87b7509cd2034b5c22f143317972b57a606068a559d535553fccb1/sgl-project/sglang-torchtpu"
---

The SGLang serving engine. The PyTorch ecosystem. Built for TPU.

SGLang-TorchTPU brings [SGLang](https://github.com/sgl-project/sglang) to Google TPUs through **torch_tpu** and **Pallas kernels**. Serve large language and vision-language models with SGLang's OpenAI-compatible API and scheduling engine, while developing in PyTorch with eager execution and TPU compilation.

## Highlights

**PyTorch-native TPU serving.** Develop with familiar PyTorch workflows and deploy on TPU7x (Ironwood), with `torch.compile` and direct compilation. Tensor, expert, data, pipeline, and context parallelism cover a range of serving configurations.

**Efficient inference at scale.** Combine prefix caching, HiCache KV offload to host memory, disaggregated prefill/decode with TP resharding, and encoder disaggregation for vision-language models. Low-precision inference includes FP8, MXFP4, INT4 W4A16, and FP8 KV cache.

**Speculative decoding.** Explore EAGLE3, DFlash, DFlash2, DSPark, and MTP for supported model configurations. The speculative decoding developer guide below covers worker selection and model-specific requirements.
