---
repo: "IBM/READI"
name: "READI"
description: "Privacy engine for AI data pipelines: PII/PHI detection, de-identification and privacy risk assessment for Python"
readmeQualityOk: true
url: "https://github.com/IBM/READI"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["de-identification", "pii-detection", "anonymization", "data-protection", "healthcare", "k-anonymity", "llm", "phi", "privacy", "python"]
stars: 12
forks: 6
openIssues: 7
closedIssues: 33
watchers: 3
contributors: 15
recentReleases: 4
createdAt: "2026-05-04T00:07:57Z"
lastCommitAt: "2026-12-29T13:38:53Z"
lastReleaseAt: "2026-12-23T17:43:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 64
maintainers: ["stefano81", "renovate[bot]", "Tuhin-SnapD"]
openGraphImageUrl: "https://opengraph.githubassets.com/756ff185eaa05e0a04492a43565aa4462f1370d332abfb272b143ea505df3847/IBM/READI"
---

> **The privacy engine for AI data pipelines** — detect, mitigate, and assess privacy risk in Python, from free text to tabular data.

READI is a pip-installable engine that slots into data and ML pipelines: find personal and sensitive information, apply de-identification, and quantify residual privacy risk. It descends from the [IBM Data Privacy Toolkit](https://github.com/IBM/data-privacy-toolkit) lineage and is built for modern compliance workflows (GDPR, HIPAA, EU AI Act) and AI model training pipelines.

---

## ⚙️ What it does

### 1. Detect — find PII and PHI in text and tables

40+ identifier types across six locales (US, UK, IT, GR, JP + international) — SSN, IBAN, ICD-9/10/11, DEA numbers, credit cards, VIN, SWIFT and more — combined with pluggable NER extractors (Hugging Face transformers, spaCy, Microsoft Presidio) and relation-extraction filtering for messy clinical text.

```python
from risk_assessment.readi.analyzer import READIAnalyzer

analyzer = READIAnalyzer()  # PHI out of the box; use DetectionType.PII for PII
entities = analyzer.detect("John Doe can be reached at john.doe@example.com")
```
