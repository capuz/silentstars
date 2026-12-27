---
repo: "Den4ikAI/runorm"
name: "runorm"
description: "A simple text normalizer for speech synthesis"
originalDescription: "Простой нормализатор текстов перед синтезом речи"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Den4ikAI/runorm"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 64
forks: 4
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2024-05-05T10:36:06Z"
lastCommitAt: "2026-12-27T12:43:39Z"
lastReleaseAt: "2026-12-20T17:39:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 35
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/68da1fc243aa338c33bd606112595ac85dc582511c8a3a44f8894b888436a4ca/Den4ikAI/runorm"
---

# RUNorm v2

Russian text normalization before speech synthesis: numbers, dates, money, units, abbreviations, acronyms, and Latin script are converted into words, with correct grammatical cases.

```python
from runorm import RUNorm

rn = RUNorm()                  # base model (RuModernBERT ONNX, default)
rn_lite = RUNorm(model="lite") # lite model (15 MB INT8 + Cross-Attention, pure NumPy)

print(rn.norm("Заплатил 15 450 ₽ за ремонт 14.03, чек № 48217."))
# Заплатил пятнадцать тысяч четыреста пятьдесят рублей за ремонт
# четырнадцатого марта, чек номер сорок восемь тысяч двести семнадцать.
```

`norm` returns a **string**. It can be printed, concatenated, and passed to the synthesizer as is. The same result also includes a breakdown: `.edits`, a list of edits (`before`, `after`, `module`, `score`), and `.text`, the same text as an explicit field.

Online demo: [Hugging Face Spaces](https://huggingface.co/spaces/RUNorm/RUNorm-demo) ·
Weights: [RUNorm/RUNorm_v2](https://huggingface.co/RUNorm/RUNorm_v2) ·
PyPI: [`runorm`](https://pypi.org/project/runorm/)
