---
repo: "NVIDIA-Omniverse-blueprints/cosmos-dataset-search"
name: "cosmos-dataset-search"
description: "NVIDIA Cosmos Dataset Search (CDS) is a comprehensive platform for semantic search across video datasets using advanced AI models."
readmeQualityOk: true
url: "https://github.com/NVIDIA-Omniverse-blueprints/cosmos-dataset-search"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 110
forks: 27
openIssues: 1
closedIssues: 1
watchers: 5
contributors: 10
recentReleases: 2
createdAt: "2025-09-19T23:23:44Z"
lastCommitAt: "2026-12-12T18:42:03Z"
lastReleaseAt: "2026-12-12T18:43:58Z"
status: "thriving"
tags: []
healthScore: 55
undervaluedScore: 26
maintainers: ["Vi-Sri", "bcostarendon"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bd1033f892e4b1510635f6289f49f21b0a4a39ea981448d23f09bc1080b350b/NVIDIA-Omniverse-blueprints/cosmos-dataset-search"
---

# NVIDIA Cosmos Dataset Search (CDS)

Cosmos Dataset Search (CDS) helps developers find and curate relevant images and video clips using text, video, images, captions and metadata.

REST APIs provide search, ingestion, collection management and curation workflows. The CLI supports common collection, ingestion and search operations.

## Key Features

### Search and Retrieval
- Multimodal search with text, video, image and frame-bundle queries
- Keyword and semantic-caption search with metadata and annotation filters
- Visual reranking, adaptive search and camera-aware retrieval
- GPU-accelerated embedding generation using the CE1 OSS PyTorch container
- Milvus for distributed vector storage with NVIDIA cuVS acceleration
- LanceDB for embedded, single-node vector storage
- Support for multiple collections and cross-modal retrieval
- Optional [event reranking](https://github.com/NVIDIA-Omniverse-blueprints/cosmos-dataset-search/blob/HEAD/docs/event-reranking.md) using stored action observations
