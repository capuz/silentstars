---
repo: "jkrukowski/swift-embeddings"
name: "swift-embeddings"
description: "Run embedding models locally in Swift using MLTensor."
readmeQualityOk: true
url: "https://github.com/jkrukowski/swift-embeddings"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
topics: ["coreml", "embeddings", "swift", "mltensor"]
stars: 155
forks: 16
openIssues: 3
closedIssues: 15
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2024-10-23T18:24:57Z"
lastCommitAt: "2026-12-22T20:15:06Z"
lastReleaseAt: "2025-05-05T17:47:01Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 22
maintainers: ["jkrukowski"]
openGraphImageUrl: "https://opengraph.githubassets.com/f75ea2cc6afd9df61f04c79a2b55b08deba1a8bba778fbcd9936f41bcbb9f336/jkrukowski/swift-embeddings"
---

# `swift-embeddings`

Run embedding models locally in `Swift` using `MLTensor`.
Inspired by [mlx-embeddings](https://github.com/Blaizzy/mlx-embeddings).

## Supported Models Architectures

### BERT (Bidirectional Encoder Representations from Transformers)

Some of the supported models on `Hugging Face`:

- [sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [sentence-transformers/msmarco-bert-base-dot-v5](https://huggingface.co/sentence-transformers/msmarco-bert-base-dot-v5)
- [sentence-transformers/LaBSE](https://huggingface.co/sentence-transformers/LaBSE)
- [thenlper/gte-base](https://huggingface.co/thenlper/gte-base)
- [google-bert/bert-base-uncased](https://huggingface.co/google-bert/bert-base-uncased)

NOTE: `google-bert/bert-base-uncased` is supported but `weightKeyTransform` must be provided in the `LoadConfig`:

```swift
let modelBundle = try await Bert.loadModelBundle(
    from: "google-bert/bert-base-uncased",
    loadConfig: .googleBert
)
```

### ModernBERT

Some of the supported models on `Hugging Face`:
