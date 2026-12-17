---
repo: "john-rocky/hf-to-litertlm"
name: "hf-to-litertlm"
description: "Custom converter: open-weight Hugging Face LLMs/VLMs -> on-device LiteRT-LM (.litertlm), with one-command reproduction"
readmeQualityOk: true
url: "https://github.com/john-rocky/hf-to-litertlm"
homepage: "https://john-rocky.github.io/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["hacktoberfest", "huggingface", "litert", "litert-lm", "llm", "on-device-ai", "quantization"]
stars: 32
forks: 6
openIssues: 2
closedIssues: 2
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-07-07T03:40:33Z"
lastCommitAt: "2026-12-17T10:27:01Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 39
maintainers: ["john-rocky", "haitsoumen007"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc72a8956f5d06a904032167264b28487d437626c6f362a14246c13d2380a397/john-rocky/hf-to-litertlm"
---

# hf-to-litertlm

Convert open-weight Hugging Face LLMs and VLMs into `.litertlm` files for Google's LiteRT-LM runtime (Android, iOS, macOS, Windows, Linux). There are 123 published conversions below, most with speeds measured on a phone and a Mac.

If you want an open model in an Android or iPhone app, look for it in the [list of converted models](#converted-models) first. If it isn't there, [ask for it](https://github.com/john-rocky/hf-to-litertlm/issues/new?template=model-request.yml) with the model's Hugging Face link. I reply on the issue with the converted file, the recipe and the measured numbers, or the reason it couldn't be converted. Two SDKs already load these files by repo name: [react-native-litert-lm](https://github.com/hung-yueh/react-native-litert-lm) and [flutter_edge_ai](https://github.com/DenisovAV/flutter_edge_ai).

## Try a published model

On a Mac, before it goes on a phone (needs [uv](https://docs.astral.sh/uv/)):

```bash
uvx litert-lm@0.20.1 run \
  --from-huggingface-repo=litert-community/LFM2.5-1.2B-Instruct \
  LFM2.5-1.2B-Instruct_int4_gpu.litertlm \
  --prompt="What is 17 + 25? Answer briefly."
```
