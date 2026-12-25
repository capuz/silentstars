---
repo: "manojmallick/gavio"
name: "gavio"
description: "The open standard AI gateway — PII protection, audit, reliability & cost control as composable interceptors. Same API in Python, Java & JavaScript."
readmeQualityOk: true
url: "https://github.com/manojmallick/gavio"
homepage: "https://manojmallick.github.io/gavio"
language: "Java"
languages: ["Java", "Python", "TypeScript"]
languagePcts: [39, 28, 26]
topics: ["ai-gateway", "ai-observability", "anthropic", "audit", "interceptor", "java", "javascript", "llm", "llmops", "openai"]
stars: 12
forks: 1
openIssues: 3
closedIssues: 62
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-01T09:02:37Z"
lastCommitAt: "2026-12-25T10:57:59Z"
lastReleaseAt: "2026-07-03T23:27:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 53
maintainers: ["manojmallick", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/61e558171fd3ac1644790c90e428382e9164001338ad6b0031e2e61974726b04/manojmallick/gavio"
---

# Gavio

**The AI request runtime and inspector for production systems.**

PII protection · audit trails · runtime events · reliability · cost control — as composable
interceptors. **Same API in Python, Java, and JavaScript.**

📖 **Docs:** [manojmallick.github.io/gavio](https://manojmallick.github.io/gavio/)

---

## What is Gavio?

Gavio sits **between your application and any LLM provider**. Every request
passes through a pre/post **interceptor chain** — PII redaction, retries, cost
tracking, audit logging, policy packs, tool runtime, runtime context — before and after the
provider call:

```
Request → [ PII Guard · Secret Scanner · … ] → Provider → [ … · PII Restore · Audit ] → Response
```

Every team re-implements the same production concerns around LLM calls: redact
PII before it leaves the building, retry on 429s, fall back to a second
provider, log an audit trail, track spend. Gavio ships them once, as swappable
interceptors, with **identical behaviour across three languages** — enforced by
[shared test vectors](https://github.com/manojmallick/gavio/blob/HEAD/test-vectors/).
