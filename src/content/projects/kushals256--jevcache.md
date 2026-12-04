---
repo: "kushals256/jevcache"
name: "jevcache"
description: "MorrowCache: open-source semantic cache for OpenAI-compatible LLM APIs. Local proxy that reuses answers for paraphrased prompts and AI agent retries. npm: @kushalicious/jevcache"
readmeQualityOk: true
url: "https://github.com/kushals256/jevcache"
homepage: "https://morrowcache.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["cache", "llm", "openai", "openrouter", "proxy", "semantic-cache", "typesafe", "hono", "typescript", "ai-agents"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-09-19T09:40:18Z"
lastCommitAt: "2026-12-04T04:44:48Z"
lastReleaseAt: "2026-09-25T06:26:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 41
maintainers: ["kushals256"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1376985157/236447ae-c5c6-47d6-a9db-5089c0153d3e"
---

# MorrowCache

An open-source **semantic cache and Agent Turn Cache for OpenAI-compatible LLM APIs**: run it locally, change your client's `baseURL`, and repeated or paraphrased questions—as well as multi-step agent retries—are served in milliseconds from cache instead of paying the model again.

* **Package & CLI:** `@kushalicious/jevcache` / `jevcache`
* **Site:** [morrowcache.vercel.app](https://morrowcache.vercel.app)
* **Agent Spec:** [morrowcache.vercel.app/llms.txt](https://morrowcache.vercel.app/llms.txt)

---

## Benchmark: Faster. Calibrated. Zero Tool Replay.

```text
call 1  "Explain mutexes simply please"     →  MISS   ~3244ms   (calls the model, stores answer)
call 2  "Please explain mutexes simply"     →  HIT     ~394ms   (same intent · 6.7× faster · saved $)
```
