---
repo: "jbsalles/Selmem"
name: "Selmem"
description: "Selective, imperfect, reconstructive memory for LLMs"
readmeQualityOk: true
url: "https://github.com/jbsalles/Selmem"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["llm-memory", "long-term-memory-llm", "memory-consolidation", "path-dependence", "rust", "selective-memory"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-04T22:56:02Z"
lastCommitAt: "2026-12-27T16:32:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 40
maintainers: ["jbsalles"]
openGraphImageUrl: "https://opengraph.githubassets.com/a19de6ef6bc5e27cb32660aea7cbf1aef731d98aa90d0398d7fb377f128415da/jbsalles/Selmem"
discussionCount: 2
---

# SelMem

**Selective reconstructive memory for an LLM entity.** · v0.5

An LLM predicts the next token from its context. Adding facts increases coverage, but does not necessarily create divergence. Given the same context, two copies of the same model tend toward similar continuations.

SelMem studies how selection, co-recall, reconstruction and sleep can give copies of the same model different ways of interpreting experience. The creative hypothesis is that those interpretations can produce a recognizable way of solving new problems.

> Give two copies of the same model the same stream of experiences for a year. Only one retains a particular hour from the first day. **Our hypothesis is that this one hour changes which later experiences each copy remembers and which it forgets.**

Early experiments motivated this hypothesis. Whether those differences persist in behavior or lead to useful creativity remains an open question.

SelMem is a Rust library and HTTP service. It lets you compare the two agents at three points — what each stores, what each retrieves for the same question, and what each says in reply.
