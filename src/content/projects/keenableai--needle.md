---
repo: "keenableai/needle"
name: "needle"
description: "NEEDLE. A live search and retrieval benchmark from Keenable.ai"
readmeQualityOk: true
url: "https://github.com/keenableai/needle"
homepage: "https://keenableai.github.io/needle/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [70, 23]
topics: ["agent", "ai", "benchmark", "search", "web"]
stars: 50
forks: 13
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2026-08-25T21:28:54Z"
lastCommitAt: "2026-11-30T14:11:49Z"
lastReleaseAt: "2026-08-27T17:21:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 42
maintainers: ["IlyaGusev", "ilya-bogin-keenable", "jliounis"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ed15668ad9b19e4f4f0267c236f7831def7b5f1cf27dbe6ab2f87a999f9ef0f/keenableai/needle"
---

# NEEDLE

Search and retrieval benchmarks from [Keenable.ai](https://keenable.ai). A
benchmark is a query set plus a scoring method. Each one is a module under
`needle` with the same two subcommands:

```bash
needle <benchmark> generate ... --out queries.jsonl   # produce query rows (JSONL)
needle <benchmark> run --queries queries.jsonl ...    # evaluate engines on them (JSON report)
```

| Benchmark | Queries | Scoring |
| --- | --- | --- |
| [`news`](#news) | fresh, time-sensitive queries from live RSS + Google Trends | LLM relevance judge → nDCG@5 |
| [`finance`](#finance) | company and financial fact lookups, gold from public registries and SEC filings | answer-recall@K + MRR@K, deterministic (optional LLM backstop) |
| [`scholar`](#scholar) | known-item paper retrieval: by title vs. by a full-text-only detail | recall@K + MRR@K by paper-id match |
| [`legal`](#legal) | known-item caselaw / CFR retrieval | recall@K + MRR@K by citation/docket/URL identity |
| [`agentic_rare`](#agentic_rare) | English rare-word queries sampled from a filtered query stream | LLM relevance judge → nDCG@5 |
