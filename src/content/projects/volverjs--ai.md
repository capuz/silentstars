---
repo: "volverjs/ai"
name: "ai"
description: "Hugging Face Transformers.js wrapper for on-device AI with web-workers"
readmeQualityOk: true
url: "https://github.com/volverjs/ai"
homepage: "https://volverjs.github.io/ai/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai", "huggingface", "huggingface-transformers", "on-device-ai", "remove-background", "transformers", "translation", "vue", "vuejs", "web-worker"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-16T18:20:25Z"
lastCommitAt: "2026-12-17T11:26:01Z"
lastReleaseAt: "2024-10-01T19:40:46Z"
status: "thriving"
tags: []
healthScore: 74
undervaluedScore: 48
maintainers: ["depfu[bot]", "alessandrobellesia"]
openGraphImageUrl: "https://opengraph.githubassets.com/65c89bfe90727a2f110f2fd9a3dbaa6952c1e90022ab551c1d777a5a73176b43/volverjs/ai"
---

## @volverjs/ai

`ai` `transformers.js` `translation` `offline` `web worker`\
`remove background` `offscreen canvas`

maintained with ❤️ by

## Get Started
Volver AI translates text using the [browser Translator API](https://developer.mozilla.org/en-US/docs/Web/API/Translator) or [Transformers.js](https://huggingface.co/docs/transformers.js). Background removal uses a separate Transformers.js worker. The TypeScript API works without Vue. Vue 3 composables are available from `@volverjs/ai/vue`.

> **Important**
>
> The MIT license covers the library code, not the models. [NLLB](https://huggingface.co/Xenova/nllb-200-distilled-600M) is CC BY-NC 4.0. Commercial use of [RMBG-1.4](https://huggingface.co/briaai/RMBG-1.4) requires a separate BRIA agreement. Neither is loaded by default. See [migration and model catalog](#migration-and-model-catalog).
>
> Inference runs locally. The first run may fetch model weights and runtime assets from external hosts. Remote image URLs also require network access. The [quantized NLLB encoder and decoder](https://huggingface.co/Xenova/nllb-200-distilled-600M/tree/main/onnx) total about 895 MB. Start loading only after the user opts in.
