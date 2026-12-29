---
repo: "ProprietaryLegal/V100-MegaSpeed-Honeypot-V-8-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
name: "V100-MegaSpeed-Honeypot-V-8-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
description: "V100 Megaspeed Honeypot V-8: DeepSeek-V4.1-Flash-1214 on eight Tesla V100 cards from 2018: our own mix of original 4-bit and EXL3 experts, sm_70 kernels, speculative decoding, 524K context, four chats at once. One script installs it."
readmeQualityOk: true
url: "https://github.com/ProprietaryLegal/V100-MegaSpeed-Honeypot-V-8-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
homepage: "https://huggingface.co/ProprietaryLegal/V100-MegaSpeed-Honeypot-V-8-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["cuda", "deepseek", "llm-inference", "speculative-decoding", "v100", "vllm", "volta", "exl3", "mixture-of-experts", "tesla-v100"]
stars: 47
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-03T17:46:23Z"
lastCommitAt: "2026-12-29T13:52:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 33
maintainers: ["ProprietaryLegal"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a41cd82348fbabca039c93d509b87bb1e4eafe01dffc82ab3b9a667d078fec9/ProprietaryLegal/V100-MegaSpeed-Honeypot-V-8-DeepSeek-V4.1-Flash-1214-EXL3-8x32GB-PP2xTP4"
---

# V100 Megaspeed Honeypot V-8: DeepSeek-V4.1-Flash-1214 on eight V100-SXM2 32 GB cards, every routed expert on the cards (PP2 x TP4)

Built by **Nick Mermiges, Esq.**, founder of [PLI Labs](https://proprietarylegal.ai/labs.html) · [proprietarylegal.ai](https://proprietarylegal.ai)

The number is the number of cards: [V-4](https://github.com/ProprietaryLegal/V100-MegaSpeed-Honeypot-V-4-DeepSeek-V4.1-Flash-1214-NVFP4-RAM-4x32GB-TP4), V-8, [V-12](https://github.com/ProprietaryLegal/V100-MegaSpeed-Honeypot-V-12-DeepSeek-V4.1-Flash-1214-NVFP4-12x32GB-PP3xTP4). Until December 28, 2026 this build was called **Volta 8X AmPLIfy**. Old links lead here, on Hugging Face too.

DeepSeek-V4.1-Flash-1214 on eight Tesla V100 cards: two pipeline stages of four tensor-parallel cards, all 15,360 routed
experts in card memory (7,449 in the model's own 4-bit format, 7,911 in EXL3 at 2.4 bits a weight on average), four slots of 524,288 tokens each, DSpark speculative decoding, and vLLM's
OpenAI-compatible API. It writes code at about 320 tokens a second and prose at about 180, and reads a 128,000-token prompt in about 11 seconds.
