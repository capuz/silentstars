---
repo: "slavadubrov/ner-field-guide"
name: "ner-field-guide"
description: "Companion code for the NER Guide 2026 article (GLiNER, spaCy, Transformers, and LLMs): exact-span NER evaluation with pinned GLiNER-family models, ONNX FP32/INT8 checks, and streaming PII buffering"
readmeQualityOk: true
url: "https://github.com/slavadubrov/ner-field-guide"
homepage: "https://slavadubrov.com/blog/2026/04/02/ner-guide/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-29T11:18:44Z"
lastCommitAt: "2026-12-28T12:16:55Z"
lastReleaseAt: "2026-10-22T21:18:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 51
maintainers: ["slavadubrov"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e3362e6129c1617291d588b5ab5ace1a3c42005706f454257c30acd27d64188/slavadubrov/ner-field-guide"
---

# NER field guide

With [uv](https://docs.astral.sh/uv/) and Make, run these commands from the repository root. Python 3.14 is the default.

```sh
make setup
make test
```

Companion code for the article
[NER Guide 2026: GLiNER, spaCy, Transformers, and LLMs](https://slavadubrov.com/blog/2026/04/02/ner-guide/).

A small reference project for engineers who need to choose or check a named
entity recognition (NER) model. It runs pinned GLiNER-family checkpoints and two
baselines on the same pinned documents and scores them as exact character spans,
with failed and missing documents kept in the denominator. It also contains the
article's other workflows: reviewed LLM annotations as GLiNER training input,
ONNX FP32/INT8 export checks, and buffered streaming PII redaction.

It is not a leaderboard. The runs below check that each path works under one set
of rules on one machine; they do not rank model families.

The code follows these article sections: GLiNER, its bi-encoder, and GLiNER2.5
(quickstart and adapters); evaluating NER (scorer and evaluation runner); LLMs as
teachers (annotation and training input); deployment optimization (ONNX); and
streaming PII.
