---
repo: "ProprietaryLegal/V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
name: "V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
description: "DeepSeek-V4.1-Flash-1214 on eight Tesla V100 cards from 2018: our own mix of original 4-bit and EXL3 experts, sm_70 kernels, speculative decoding, 524K context, four chats at once. One script installs it."
readmeQualityOk: true
url: "https://github.com/ProprietaryLegal/V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
homepage: "https://huggingface.co/ProprietaryLegal/Volta-8X-AmPLIfy-DeepSeek-V4.1-Flash-1214-EXL3-8xV100-SXM2-PP2xTP4"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["cuda", "deepseek", "llm-inference", "speculative-decoding", "v100", "vllm", "volta", "exl3", "mixture-of-experts", "tesla-v100"]
stars: 46
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-03T17:46:23Z"
lastCommitAt: "2026-12-28T13:34:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 31
maintainers: ["ProprietaryLegal"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9909351d133f4b798c4df1b1d9929bf638669c549a7f79449fa9c19afa640e2/ProprietaryLegal/V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
---

# V100 Mega Speed Honeypot: DeepSeek-V4.1-Flash-1214 on eight V100-SXM2 32 GB cards, every routed expert on the cards (PP2 x TP4)

Built by **Nick Mermiges, Esq.**, founder of [PLI Labs](https://proprietarylegal.ai/labs.html) · [proprietarylegal.ai](https://proprietarylegal.ai)

Until December 28, 2026 this build was called **Volta 8X AmPLIfy**. Old links lead here, and the model files keep that name on Hugging Face.

DeepSeek-V4.1-Flash-1214 on eight Tesla V100 cards: two pipeline stages of four tensor-parallel cards, all 15,360 routed
experts in card memory (7,449 in the model's own 4-bit format, 7,911 in EXL3 at 2.4 bits a weight on average), four slots of 524,288 tokens each, DSpark speculative decoding, and vLLM's
OpenAI-compatible API. It writes at about 240 tokens a second and reads a 128,000-token prompt in about 11 seconds.

**The model files are on Hugging Face: [Volta 8X AmPLIfy, a mixed EXL3 and 4-bit quantization](https://huggingface.co/ProprietaryLegal/Volta-8X-AmPLIfy-DeepSeek-V4.1-Flash-1214-EXL3-8xV100-SXM2-PP2xTP4).** The scripts here download them.
