---
repo: "ProprietaryLegal/V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-NVFP4-12x32GB-PP3xTP4"
name: "V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-NVFP4-12x32GB-PP3xTP4"
description: "DeepSeek-V4.1-Flash-1214 on twelve V100-SXM2 32 GB cards: every routed expert in NVFP4, PP3 x TP4, eight slots of 524K context; one chat at 128K writes 330 tok/s code, 182 prose, and reads prompts at 10,650 tok/s."
readmeQualityOk: true
url: "https://github.com/ProprietaryLegal/V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-NVFP4-12x32GB-PP3xTP4"
homepage: "https://proprietarylegal.ai/labs.html"
language: "Python"
languages: ["Python"]
languagePcts: [80]
stars: 23
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-18T01:51:04Z"
lastCommitAt: "2026-12-28T13:34:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 33
maintainers: ["ProprietaryLegal"]
openGraphImageUrl: "https://opengraph.githubassets.com/3edfc3b64f5131cc12b4d9d2a0e5110018829d1a4ebf7f92cb70bbee9c54984a/ProprietaryLegal/V100-MegaSpeed-Honeypot-DeepSeek-V4.1-Flash-1214-NVFP4-12x32GB-PP3xTP4"
---

# V100 Mega Speed Honeypot: DeepSeek-V4.1-Flash-1214 on twelve V100-SXM2 32 GB cards, all routed experts from the NVFP4 pack (PP3 x TP4)

Built by **Nick Mermiges, Esq.**, founder of [PLI Labs](https://proprietarylegal.ai/labs.html) · [proprietarylegal.ai](https://proprietarylegal.ai)

Until December 28, 2026 this build was called **Volta 12X AmPLIfy**. Old links lead here, and the model files keep that name on Hugging Face.

DeepSeek-V4.1-Flash-1214 served from twelve Tesla V100 cards: three pipeline stages of four tensor-parallel cards, all
15,360 routed experts in card memory (MXFP4 with the exact values of the NVFP4 source), eight slots for chats of up to 524,288 tokens, DSpark speculative decoding, and
vLLM's OpenAI and Anthropic APIs.
