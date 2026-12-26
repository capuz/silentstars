---
repo: "DarkSorrow/llamarn"
name: "llamarn"
description: "React Native library for on-device LLM inference using llama.cpp. Part of Novastera CRM/ERP platform ecosystem."
readmeQualityOk: true
url: "https://github.com/DarkSorrow/llamarn"
homepage: "https://www.npmjs.com/package/@novastera-oss/llamarn"
language: "C++"
languages: ["C++"]
languagePcts: [77]
topics: ["ai", "llamacpp", "react-native"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-05-26T19:49:52Z"
lastCommitAt: "2026-12-26T20:43:35Z"
lastReleaseAt: "2025-05-31T18:31:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 69
undervaluedScore: 61
maintainers: ["DarkSorrow"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab54f2e2d1191b755f9100de2243467871ef57a0b289919f8e05a31aac9ad5c0/DarkSorrow/llamarn"
fundingLinks: ["GITHUB:https://github.com/DarkSorrow"]
---

# LlamaRN

Run language models on the phone itself, in React Native. A thin Turbo Module around [llama.cpp](https://github.com/ggml-org/llama.cpp) for iOS and Android: offline, and nothing leaves the device.

- **Chat and text**, streamed, with tool calling and thinking models
- **Speech to text**, also for long recordings
- **Images** in a chat, and image and text embeddings
- **Fast and easy on the battery, on each kind of phone:** it picks the NPU, the GPU or the right CPU cores, and how much of the model fits in memory
- **Reuses what it already read**, so the next question in a chat starts quickly

## Speed and battery on different phones

The library looks at the phone and takes the best processor that gives correct answers there. Your app has nothing to choose.

| Phone | Runs on |
| --- | --- |
| Snapdragon 8 Gen 3, 8 Elite and newer | NPU, the phone's AI chip |
| iPhone 12, SE 3 and newer | GPU |
| All others | The fast CPU cores, with code made for that processor |

What to expect from a small model (Qwen3.5-0.8B Q4_0). Reading and writing are in tokens per second, the picture is the time to the first word of the answer:
