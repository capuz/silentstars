---
repo: "pinecone-io/pinecone-text"
name: "pinecone-text"
description: "Pinecone text client library"
readmeQualityOk: true
url: "https://github.com/pinecone-io/pinecone-text"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 69
forks: 36
openIssues: 19
closedIssues: 8
watchers: 2
contributors: 21
recentReleases: 0
createdAt: "2023-02-28T09:06:57Z"
lastCommitAt: "2026-12-29T22:55:41Z"
lastReleaseAt: "2023-04-05T07:09:01Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 59
undervaluedScore: 27
maintainers: ["joerg84", "jhamon"]
openGraphImageUrl: "https://opengraph.githubassets.com/3830b6d1e3bb4ac95c61e91dd499e75c7c8f3a2b0c119b6f57712d66b0e4f2f6/pinecone-io/pinecone-text"
---

Pinecone Text Client

The Pinecone Text Client is a Python package that provides text utilities designed for seamless integration with Pinecone's [sparse-dense](https://docs.pinecone.io/guides/search/hybrid-search) (hybrid) semantic search.

> **New projects:** Pinecone can now create sparse vectors for you. Use the hosted [`pinecone-sparse-english-v0`](https://docs.pinecone.io/models/pinecone-sparse-english-v0) model with [hybrid search](https://docs.pinecone.io/guides/search/hybrid-search), or [full-text search](https://docs.pinecone.io/guides/search/full-text-search) for keyword (BM25) ranking, instead of encoding on the client with this package.

> **_⚠️ Warning_**
>
> This is a **public preview** ("Beta") version.   
> For any issues or requests, please reach out to our [support](https://github.com/pinecone-io/pinecone-text/blob/HEAD/support@pinecone.io) team.
## Installation
To install the Pinecone Text Client, use the following command:
```bash
pip install pinecone-text
```

If you wish to use `SpladeEncoder`, you will need to install the `splade` extra:
```bash
pip install pinecone-text[splade]
```
