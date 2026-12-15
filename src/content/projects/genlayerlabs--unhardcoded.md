---
repo: "genlayerlabs/unhardcoded"
name: "unhardcoded"
description: "OpenAI-compatible LLM policy router"
readmeQualityOk: true
url: "https://github.com/genlayerlabs/unhardcoded"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 8
forks: 7
openIssues: 4
closedIssues: 3
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-06-22T11:56:15Z"
lastCommitAt: "2026-12-15T15:08:13Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 57
maintainers: ["jmlago", "MuncleUscles", "acastellana"]
openGraphImageUrl: "https://opengraph.githubassets.com/153e70909f02ca1896db5ffb419a92f9983a357426a68ca54e3ecb228af89f1c/genlayerlabs/unhardcoded"
---

# unhardcoded

An OpenAI-compatible **LLM router**. Instead of hardcoding a model, a caller
sends a **policy** with each request: the host filters the candidate models to
those that qualify, ranks the survivors and picks one (e.g. the cheapest that
passes) — over your own provider keys — and falls back automatically when a
provider errors. Every run records which models passed, which were rejected and
why.

**Decision models**, including Jev, use the same policy selection and fallback
engine through `POST /v1/decisions` (`/v1/systemone` alias). Discover them in the
dashboard's **Decision models** category or `/v1/models?type=decisions`.
See [decision routing, provider requirements and examples](https://github.com/genlayerlabs/unhardcoded/blob/HEAD/docs/DECISION-MODELS.md).
The same decision policies can [classify context fragments for selective
compaction](https://github.com/genlayerlabs/unhardcoded/blob/HEAD/docs/FRAGMENT-COMPACTION.md), with generative summaries only where needed.
