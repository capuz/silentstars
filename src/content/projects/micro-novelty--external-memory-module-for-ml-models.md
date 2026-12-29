---
repo: "Micro-Novelty/external-memory-module-for-ML-models"
name: "external-memory-module-for-ML-models"
description: "AbstractIntegratedModule or short as *AIM* is a library that provide scikit-learn models with external memory for stateful continual learning behavior where the models can learn beyond single task."
readmeQualityOk: true
url: "https://github.com/Micro-Novelty/external-memory-module-for-ML-models"
language: "Python"
languages: ["Python", "Cython"]
languagePcts: [75, 24]
topics: ["efficient-transformer", "local-ai-agents", "machine-learning-algorithms", "machine-learning-models", "mlp-classifier", "peer-to-peer", "ai-agent-library", "federated-learning-ai", "edge-ai", "open-source"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-03-26T07:37:42Z"
lastCommitAt: "2026-12-29T10:24:44Z"
lastReleaseAt: "2026-06-02T02:57:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "community_hub"]
healthScore: 99
undervaluedScore: 62
maintainers: ["Micro-Novelty"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a4117fded9e4b1f2df0ece18c0c5433577ad2683c7fb3a8cf19f870b3bd1be2/Micro-Novelty/external-memory-module-for-ML-models"
discussionCount: 26
---

# [=] AbstractIntegratedModule 

**Custom made specialized Python framework that provide external memory module for Scikit-learn models and optimizedd Deep learning models with built in external memory.**
_________________________________________________________________________________________________

_________________________________________________________________________________________________

## Intro:
AbstractIntegratedModule or short as *AIM* is Python library that **provides an external memory for python scikit-learn ML models and also regular DL models (MLP, Transformer) that is already backed by *external memory* from SQLite database to store weights as memory, each memory inside the Model is auditable, transparent, and allows user to create a different memory for the model to learn new samples, without overwriting the *previous saved, trained weights* inside the SQlite database from different tasks**. Users can firstly train the model, and load the required weights for that specific memory name for later usage, train the current Model with another task while preserving the previous trained weights as memory inside the SQlite Database.
