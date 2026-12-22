---
repo: "YousufFFFF/indic-rag-hallu"
name: "indic-rag-hallu"
description: "Claim-level hallucination detection for RAG in low-resource Indic languages"
readmeQualityOk: true
url: "https://github.com/YousufFFFF/indic-rag-hallu"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 16
forks: 7
openIssues: 6
closedIssues: 23
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-11-19T15:19:12Z"
lastCommitAt: "2026-12-22T19:37:56Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 49
maintainers: ["YousufFFFF", "snehaa-14", "joffinkoshy"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1e82375e404f6db8852931b0730e65ac0efed6eb4fd8421c0d713d83f53b6a9/YousufFFFF/indic-rag-hallu"
---

# Hallucination Detection in RAG for Low-Resource Indic Languages

A claim-level framework that checks whether an LLM answer in an Indian language is actually supported by the passages retrieved for it, with span-level attribution.

> **The detector never asks "is this true?". It asks "does the retrieved evidence say this?"**
> Every claim either points at the retrieved passage that supports or contradicts it, or is marked unsupported. Retrieval scores are carried through every stage, so a retrieval failure can be told apart from a generation failure.

Final-year B.E. (AI & Data Science) project, JSPM's Narhe Technical Campus, Pune, 2026–27: Mohammed Yousuf Ansari, Mukta Dhage, Sneha Shinde, Srushti Kondhalkar.

**Status:** M0, the Hindi vertical slice (pilot). Languages in scope: Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Malayalam, Gujarati, Punjabi (`configs/languages.yaml`); M0 enables Hindi. See [`docs/PLAN.md`](https://github.com/YousufFFFF/indic-rag-hallu/blob/HEAD/docs/PLAN.md) for the plan and [`docs/PROGRESS.md`](https://github.com/YousufFFFF/indic-rag-hallu/blob/HEAD/docs/PROGRESS.md) for the log.
