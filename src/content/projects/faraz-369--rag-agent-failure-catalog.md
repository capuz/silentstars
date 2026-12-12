---
repo: "faraz-369/rag-agent-failure-catalog"
name: "rag-agent-failure-catalog"
description: "Catalog of silent failures in RAG systems and AI agents, with reproduce, detect and mitigate code"
readmeQualityOk: true
url: "https://github.com/faraz-369/rag-agent-failure-catalog"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "evaluation", "hallucination", "llm", "llm-evaluation", "python", "rag", "reliability"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-21T09:57:31Z"
lastCommitAt: "2026-12-12T21:32:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["faraz-369"]
openGraphImageUrl: "https://opengraph.githubassets.com/31b617698dfb0f422677a58fe0977d2560d1cbafb75230eb28a98776fdebb393/faraz-369/rag-agent-failure-catalog"
---

# rag-agent-failure-catalog.................

A catalog of common, expensive *silent* failures in RAG systems and AI agents, each with a minimal reproduction, a detector and a mitigation you can lift into your own code.

## Why this exists

Most production incidents in LLM systems are not crashes. The request succeeds, latency is normal, the output is fluent and well-formatted, and it is wrong, incomplete or unsupported. Standard monitoring does not see it: no exception, no status code, no spike. It surfaces later as a customer complaint, a corrected report or a decision made on a number that was never in the source.

These failures share a few traits:

- **They look like success.** The answer is confident and specific.
- **They are statistical.** Same input, different day, different result, which makes them hard to reproduce and easy to dismiss.
- **They cluster in the expensive places:** prices, limits, dates, policies, "no results found".
- **They are caught by evals, not by logs.** If you do not measure them, you do not know your rate.
