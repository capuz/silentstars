---
repo: "nasser-gh/Tabayyan"
name: "Tabayyan"
description: "Saudi-aware PII detection & redaction for LLM pipelines. Checksum-validates National ID, Iqama, IBAN, CR, VAT, +966 numbers, passport & more; evasion-resistant; redacts before OpenAI/Anthropic with PDPL/NDMO audit. Local-first, zero telemetry."
readmeQualityOk: true
url: "https://github.com/nasser-gh/Tabayyan"
homepage: "https://pypi.org/project/tabayyan/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["data-privacy", "llm", "nlp", "pdpl", "pii", "privacy", "python", "redaction", "saudi-arabia", "security"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-06-26T13:09:15Z"
lastCommitAt: "2026-12-14T09:48:53Z"
lastReleaseAt: "2026-12-14T09:22:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 44
maintainers: ["nasser-gh"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a137fd4ea04cde235c024567f1ba941c95e41f18c1c2d6da8ac8973136fab23/nasser-gh/Tabayyan"
discussionCount: 1
---

Generic PII libraries target international identifiers and either miss Saudi ones
or flag them with no validation. **Tabayyan** adds first-class Saudi & Arabic
identifier support, backed by real checksums — extensible and production-friendly.

```bash
pip install tabayyan
```

> **Note**
>
> A detection **aid**, not a compliance guarantee — deploy it as one layer in a
> defense-in-depth strategy, with human review for LOW-confidence findings.
> See [Scope and honest limits](#scope-and-honest-limits).

## How it works

## Before / after

`scan_and_redact(text, "mask")` — detects, then rewrites the original text in place:

```text
المريض محمد بن عبدالله
National ID: 1158813996
Phone: +966512345678
```

```text
المريض [ARABIC_NAME]
National ID: [SAUDI_NATIONAL_ID]
Phone: [SAUDI_MOBILE]
```
