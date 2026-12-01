---
repo: "bicardinal/brinicle"
name: "brinicle"
description: "A resource-efficient C++ vector index engine built for low-RAM production workloads"
readmeQualityOk: true
url: "https://github.com/bicardinal/brinicle"
homepage: "https://brinicle.bicardinal.com"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [67, 32]
topics: ["embeddings", "hnsw", "rag", "retrieval", "vector-search", "brinicle"]
stars: 103
forks: 5
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 2
createdAt: "2025-12-22T15:12:59Z"
lastCommitAt: "2026-12-01T11:38:11Z"
lastReleaseAt: "2026-09-30T12:04:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 26
maintainers: ["saeeddhqan"]
openGraphImageUrl: "https://opengraph.githubassets.com/2219aaf67486d2d89689caa6d3da82f8b47ea81627ec27779487f38347a2ef1e/bicardinal/brinicle"
---

<img
    src="https://raw.githubusercontent.com/bicardinal/brinicle/HEAD/docs/brinicle-header.png"
    alt="Brinicle — disk-first vector search engine"
    width="100%"
  />
  

# brinicle

brinicle is a disk-first HNSW retrieval engine for vector search, structured item search, hybrid search, and autocomplete.
It gives you a simple Python API for building search over embeddings, product catalogs, structured records, and query suggestions without running a heavy search database.

On 1.2 Million Amazon products, brinicle achieved sub-millisecond p99 latency and 1,731 MB peak search memory, the lowest among brinicle, Meilisearch, OpenSearch, Typesense, and Weaviate. It also achieved the best Hit@1 and nDCG@10 in that benchmark.

```bash
pip install brinicle
```

```python
import numpy as np
import brinicle

D = 384
n = 1000

X = np.random.randn(n, D).astype(np.float32)
q = np.random.randn(D).astype(np.float32)

engine = brinicle.VectorEngine("vector_index", dim=D)

engine.init(mode="build")

for i in range(n):
    engine.ingest(str(i), X[i])

engine.finalize()

print(engine.search(q, k=10))
["42", "318", "7", "901", "114", "68", "529", "203", "771", "16"]
```
