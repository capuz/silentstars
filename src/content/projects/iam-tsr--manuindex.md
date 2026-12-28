---
repo: "iam-tsr/ManuIndex"
name: "ManuIndex"
description: "High performing retrieval engine"
readmeQualityOk: true
url: "https://github.com/iam-tsr/ManuIndex"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["information-retrieval", "research-project", "vectorstore"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-06-19T16:55:38Z"
lastCommitAt: "2026-12-28T13:35:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 20
maintainers: ["iam-tsr"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1274576504/eaf96d90-155a-49cf-a8c3-83d4fd282a7a"
---

ManuIndex indexes plain text and Markdown in a local SQLite database. Given a question, it finds relevant documents and returns passages with surrounding context. You can display those passages directly or pass them to a language model to generate an answer.

## Quickstart

From the repository root, install the package with **Python 3.10 or later**:

```bash
python -m pip install .
```

Set `OPENAI_API_KEY` in your environment. This example sends the [sample paper](https://github.com/iam-tsr/ManuIndex/blob/HEAD/examples/sample.md) to OpenAI for summarization and embedding, then searches the local index. API usage may incur charges.
