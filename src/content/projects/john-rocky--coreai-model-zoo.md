---
repo: "john-rocky/coreai-model-zoo"
name: "coreai-model-zoo"
description: "Downloadable models and conversion recipes for Apple's Core AI on iPhone and Mac. Chat, vision, speech and generative models with per-model validation records, Swift examples through CoreAIKit, and a downloadable Mac app."
readmeQualityOk: true
url: "https://github.com/john-rocky/coreai-model-zoo"
homepage: "https://john-rocky.github.io/coreai-model-zoo/"
language: "Python"
languages: ["Python", "Swift"]
languagePcts: [71, 23]
topics: ["ai", "apple-silicon", "coreai", "gemma4", "granite", "ios", "iphone", "lfm", "llm", "local-llm"]
stars: 472
forks: 35
openIssues: 4
closedIssues: 26
watchers: 4
contributors: 5
recentReleases: 1
createdAt: "2026-06-10T05:21:10Z"
lastCommitAt: "2026-12-29T08:01:57Z"
lastReleaseAt: "2026-10-31T19:47:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 28
maintainers: ["john-rocky"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c884c5da2592f29c81710a451731bb8acf2e153ed9fddddc4fdb6171af6f277/john-rocky/coreai-model-zoo"
discussionCount: 3
---

# CoreAI-Model-Zoo

Core AI is Apple's on-device ML runtime in iOS 27 / macOS 27 and the successor to Core ML. This repo is a community catalog of more than 90 open models converted to it, ready to download from Hugging Face. It is not affiliated with Apple. Each model's output was compared with the original before it shipped, and each comes with a conversion recipe. You can try them in the CoreAI Zoo app or add one to your own Swift app.

PyTorch models are exported with Apple's `coreai-torch` into `.aimodel` bundles that run on the GPU or the Neural Engine. On the June 2026 betas, Qwen3-8B in 4-bit decoded at 94 tok/s on an M4 Max GPU, against 90 for MLX under the same protocol ([apple-silicon-llm-bench](https://github.com/john-rocky/apple-silicon-llm-bench)). Qwen3.5-0.8B decoded at 69.7 to 74.0 tok/s on an iPhone 17 Pro GPU.

## Try it

To try a model without building anything, get CoreAI Zoo for [iPhone](https://apps.apple.com/us/app/coreai-zoo/id6780135339) or [Mac](https://github.com/john-rocky/coreai-model-zoo/releases/latest). The iPhone app needs iOS 27, and the Mac app needs macOS 27 on Apple silicon. Both OS versions are out now, and models download inside the app.
