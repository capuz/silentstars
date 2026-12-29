---
repo: "john-rocky/LiteRT-Models"
name: "LiteRT-Models"
description: "Converted TFLite Model Zoo for Android with LiteRT CompiledModel GPU acceleration"
readmeQualityOk: true
url: "https://github.com/john-rocky/LiteRT-Models"
homepage: "https://john-rocky.github.io/"
language: "Kotlin"
languages: ["Kotlin", "Python"]
languagePcts: [66, 25]
topics: ["android", "gpu", "litert", "machine-learning", "object-detection", "on-device-ai", "tflite", "yolo"]
stars: 42
forks: 6
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-04-01T08:20:44Z"
lastCommitAt: "2026-12-29T07:56:31Z"
lastReleaseAt: "2026-12-07T22:29:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 44
maintainers: ["john-rocky"]
openGraphImageUrl: "https://opengraph.githubassets.com/c341ecbfa00ac7ffa25f9bdbf83c7cf1422328c1053bd41e65235af830c12259/john-rocky/LiteRT-Models"
---

# LiteRT-Models

This repo has more than 120 models converted to run on Android with LiteRT, Google's on-device ML runtime. LiteRT is the new name of TensorFlow Lite. Most models come with input and output shapes, preprocessing, the conversion script and a standalone Kotlin sample app.

Most of the `.tflite` models run every op on the phone's GPU through [`CompiledModel`](https://ai.google.dev/edge/litert). For example, DINOv2 ViT-S/14 at 448² runs in 53.6 ms on a Galaxy S26 GPU. The chat models run on [LiteRT-LM](https://github.com/google-ai-edge/LiteRT-LM), on a phone or a Mac. In an iPhone or Mac app, the Swift package [swift-litert-lm](https://github.com/john-rocky/swift-litert-lm) runs Gemma 4 and other `.litertlm` files.

**If you like this repository, please give it a star.**

## Run a model

Download a `.tflite` from [MODELS.md](https://github.com/john-rocky/LiteRT-Models/blob/HEAD/MODELS.md), put it in `app/src/main/assets/`, and add the dependency from Google Maven:

```kotlin
implementation("com.google.ai.edge.litert:litert:2.1.3")
```
