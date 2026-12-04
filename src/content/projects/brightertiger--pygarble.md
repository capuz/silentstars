---
repo: "brightertiger/pygarble"
name: "pygarble"
description: "Local Python text screening: PII, secrets, profanity, gibberish and redaction. No LLM calls; zero-dependency base with optional local backends."
readmeQualityOk: true
url: "https://github.com/brightertiger/pygarble"
homepage: "https://brightertiger.github.io/pygarble/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["nlp", "nlp-machine-learning", "gibberish-detection", "pii-detection", "profanity-detection", "python", "redaction", "secret-detection", "text-screening"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 4
recentReleases: 1
createdAt: "2025-09-14T06:18:05Z"
lastCommitAt: "2026-12-04T19:52:22Z"
lastReleaseAt: "2026-10-12T16:52:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 71
maintainers: ["brightertiger"]
openGraphImageUrl: "https://opengraph.githubassets.com/d63729333c5ebd667ce7e15a73288d3516f4fd215f1d5e1b851f3f98782ae7f3/brightertiger/pygarble"
---

# pygarble

**Detect garbled text (gibberish) locally with fixed rules and statistics. No LLM calls or model downloads; the base install has no runtime dependencies.**

[Documentation](https://brightertiger.github.io/pygarble/) · [Changelog](https://github.com/brightertiger/pygarble/blob/main/CHANGELOG.md) · [Issues](https://github.com/brightertiger/pygarble/issues)

## Install

```bash
pip install pygarble
```

```python
from pygarble import EnsembleDetector

detector = EnsembleDetector()
print(detector.predict("asdkjh qwpoeiru zmxncb"))  # True
print(detector.score("asdkjh qwpoeiru zmxncb"))  # 1.0
print(detector.predict("Thanks, lgtm. See you at 10."))  # False
```

The check is English-specific, so personal names and words from other languages can be flagged. Pass `allowlist=` for known terms.
