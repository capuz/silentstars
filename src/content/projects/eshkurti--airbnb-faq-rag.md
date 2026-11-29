---
repo: "eshkurti/airbnb-faq-rag"
name: "airbnb-faq-rag"
description: "Python RAG assistant answering Airbnb help-center questions via NumPy embedding retrieval and OpenRouter LLMs, benchmarked against full-context prompting"
readmeQualityOk: true
url: "https://github.com/eshkurti/airbnb-faq-rag"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["embeddings", "industry-4-0", "llm", "numpy", "openrouter", "python", "rag", "retrieval-augmented-generation", "semantic-search"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-10T17:34:27Z"
lastCommitAt: "2026-11-29T12:20:11Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 16
maintainers: ["eshkurti"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0dd93ec835f2cd6952e94a93f42fc577098bf91ee50ba60c3b79e6122e6bd62/eshkurti/airbnb-faq-rag"
---

# Airbnb FAQ RAG: retrieval vs. full-context prompting

A command-line question-answering assistant over 422 Airbnb help-center articles, built to
compare two ways of giving an LLM domain knowledge. [`rag_chat.py`](https://github.com/eshkurti/airbnb-faq-rag/blob/HEAD/rag_chat.py) embeds the
question, retrieves the five most similar articles and sends only those to the model.
[`context_extension_chat.py`](https://github.com/eshkurti/airbnb-faq-rag/blob/HEAD/context_extension_chat.py) sends all 422 articles with every
question. [`eval/compare.py`](https://github.com/eshkurti/airbnb-faq-rag/blob/HEAD/eval/compare.py) runs both on 20 fixed questions and measures
tokens, cost, latency, retrieval recall and refusals.

Team project for the Practical Studies Industry 4.0 course (M.Eng. Software Engineering for
Industrial Applications, Hochschule Hof); I built the code, my teammates worked on the study
and presentation sections. The final presentation is in
[`docs/industry40_final_presentation.pdf`](https://github.com/eshkurti/airbnb-faq-rag/blob/HEAD/docs/industry40_final_presentation.pdf).
