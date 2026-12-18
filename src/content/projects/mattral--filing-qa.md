---
repo: "Mattral/filing-qa"
name: "filing-qa"
description: "Multimodal RAG for financial filings. Hybrid dense+BM25 retrieval (RRF), numeric grounding checks, a sandboxed calculator and cited answers. Measured on a 119-question golden set: evidence hit@5 0.71, asked-for figure stated in 68% of answers (one model). Chart extraction is implemented but not yet validated. FastAPI, CLI."
readmeQualityOk: true
url: "https://github.com/Mattral/filing-qa"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["async-processing", "document-intelligence", "financial-ai", "llm", "machine-learning", "multimodal", "observability", "pydantic", "rag", "retrieval-augmented-generation"]
stars: 111
forks: 21
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-02-01T04:46:37Z"
lastCommitAt: "2026-12-18T05:41:48Z"
lastReleaseAt: "2026-06-17T05:11:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 47
maintainers: ["Mattral"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ea76f2fbc8dca433861d7f4ba40416fcb036131e63509ab1ddc06ac74945001/Mattral/filing-qa"
---

# filing-qa

> **A research prototype for question answering over financial filings.** Multimodal RAG with
> hybrid retrieval and numeric grounding checks, measured on a 119-question golden set. It has
> not been run as a real deployment.

## Status

**Measured** by scripts in this repo, with raw outputs in [`evals/results/`](https://github.com/Mattral/filing-qa/blob/HEAD/evals/results/)
([BENCHMARK_RESULTS.md](https://github.com/Mattral/filing-qa/blob/HEAD/BENCHMARK_RESULTS.md)):

* Golden-set integrity: 119 questions over 16 public filings. All 209 evidence strings were found
  in the source documents, and all 42 calculations reproduce.
* Offline retrieval on those filings, with no reranker: an answer-bearing chunk is in the top 5
  for 71% of questions at default settings.
* Answer quality for one model (`gemini-3.8-flash`) in one run, scored by deterministic checks
  with no LLM judge: the asked-for figure is stated in 68% of answers.

**Not measured:**
