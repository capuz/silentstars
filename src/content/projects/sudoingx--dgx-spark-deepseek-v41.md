---
repo: "sudoingX/dgx-spark-deepseek-v41"
name: "dgx-spark-deepseek-v41"
description: "DeepSeek-V4.1-Flash on two NVIDIA DGX Sparks: EXL3 weights from the official checkpoint, upstream vLLM with our patches and decode kernels"
readmeQualityOk: true
url: "https://github.com/sudoingX/dgx-spark-deepseek-v41"
homepage: "https://huggingface.co/sudoingx/DeepSeek-V4.1-Flash-1214-EXL3-2.8bpw"
language: "Python"
languages: ["Python"]
languagePcts: [70]
topics: ["deepseek", "dgx-spark", "exl3", "gb10", "quantization", "vllm"]
stars: 53
forks: 3
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-12T11:33:35Z"
lastCommitAt: "2026-12-17T05:26:45Z"
lastReleaseAt: "2026-12-17T05:27:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 16
maintainers: ["sudoingX"]
openGraphImageUrl: "https://opengraph.githubassets.com/f693c34cb07b0b53c74b587320ec059200f49525c2c9d8101de43646fd8b663c/sudoingX/dgx-spark-deepseek-v41"
---

# dgx-spark-deepseek-v41

DeepSeek-V4.1-Flash on two NVIDIA DGX Sparks, from weights we quantized out of the official checkpoints, served by upstream vLLM with our patches and one plugin (our own decode kernels), tensor parallel 2 over the ConnectX link. The v2.1 build of DeepSeek-V4.1-Flash-1214 matches native 1214 on HumanEval+, MBPP+, IFEval and two medical image sets, and on the same two boxes it decodes faster than Mia-AiLab's 1214 recipe on TensorFold on code (+11.7%) and structured output (+3.1%); that recipe is 2.9% faster on prose with its expert pruning on, 25-39% faster at prefill, and serves 1M tokens a request to this build's 262,144. By KLD against native 1214 it is second of the three 1214 packs we measured, behind Avifenesh's 2.8 bpw pack (built with their own quantizer in this repo's format) and ahead of Mia-AiLab's 2.9 bpw. The v2.0 build of 1017 is the closest to native 1017 of the five 1017 packs we measured, and decodes faster than TensorFold on code (+5.3% to +6.2%) and structured output (+2.0% to +2.8%) with prose level.
