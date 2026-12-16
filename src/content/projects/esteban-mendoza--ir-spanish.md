---
repo: "esteban-mendoza/ir-spanish"
name: "ir-spanish"
description: "Evaluating rank fusion vs. neural rerankers for semantic Information Retrieval in Spanish with the dataset MessIRve"
readmeQualityOk: true
url: "https://github.com/esteban-mendoza/ir-spanish"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [56, 43]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-03-20T18:39:17Z"
lastCommitAt: "2026-12-16T02:13:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["esteban-mendoza"]
openGraphImageUrl: "https://opengraph.githubassets.com/90f05759c27a336a218504794a766c9069aec6ec4588723455afd6ba9f75edb2/esteban-mendoza/ir-spanish"
---

# Rank Fusion for Spanish Information Retrieval

**Evaluación de estrategias de fusión de rangos (*rank fusion*) en la recuperación de información en español: un análisis sobre el conjunto de datos MessIRve**

Thesis project by **Jorge Esteban Mendoza Ortiz**, advised by **Dra. Helena Gómez Adorno** (IIMAS-UNAM).

---

## Overview

This project investigates whether combining the ranked results of multiple open-source retrieval models through rank fusion algorithms can improve information retrieval effectiveness in Spanish, and whether such hybrid systems can match or surpass proprietary baselines reported in the literature.

We evaluate on [**MessIRve**](https://huggingface.co/datasets/spanish-ir/messirve) — a large-scale Spanish IR dataset with ~700,000 queries derived from real search intents via Google's autocomplete API, paired with relevant passages from Spanish Wikipedia.

**Metrics:** nDCG@10, Recall@100, MRR@10, MAP, Precision@10, and Precision@50.
