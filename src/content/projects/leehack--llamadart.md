---
repo: "leehack/llamadart"
name: "llamadart"
description: "Cross-platform on-device LLM inference for Dart & Flutter: GGUF via llama.cpp and LiteRT-LM on Android, iOS, macOS, Windows, Linux and web."
readmeQualityOk: true
url: "https://github.com/leehack/llamadart"
homepage: "https://llamadart.leehack.com"
language: "Dart"
languages: ["Dart"]
languagePcts: [94]
topics: ["dart", "flutter", "gguf", "litert-lm", "llama-cpp", "llm", "local-llm", "offline", "on-device-ai", "webgpu"]
stars: 99
forks: 41
openIssues: 73
closedIssues: 1227
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2026-01-28T02:24:25Z"
lastCommitAt: "2026-12-29T10:27:21Z"
lastReleaseAt: "2026-02-03T02:06:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 48
maintainers: ["leehack", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdf5721f08fe77fa65912449d623405d882105f207edd34feec7a0ea6c660742/leehack/llamadart"
---

# llamadart

**Run LLMs on the user's device from Flutter and Dart, with one API.**

`llamadart` runs GGUF models through llama.cpp and `.litertlm` bundles through
LiteRT-LM on Android, iOS, macOS, Linux, Windows and the web. Prompts stay on
the device: there is no inference server and no API key, and native targets
need no network once the model is downloaded. Web support is experimental.

## Features

| Feature | What you get | Guide |
| --- | --- | --- |
| Chat and text generation | Streaming replies, multi-turn `ChatSession`, cancellable tasks | [Generation and streaming](https://llamadart.leehack.com/docs/guides/generation-and-streaming) |
| Parallel generation | Up to N chats share one llama.cpp context and decode batch, native only | [Parallel generations](https://llamadart.leehack.com/docs/guides/generation-and-streaming#parallel-generations) |
| Sampler controls | Typical-p, top-n-sigma, XTC, dynamic temperature, Mirostat, DRY, logit bias and end-of-generation suppression on capable native and Web llama.cpp runtimes | [Runtime parameters](https://llamadart.leehack.com/docs/configuration/runtime-parameters#sampler-controls) |
