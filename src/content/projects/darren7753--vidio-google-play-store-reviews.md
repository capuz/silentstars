---
repo: "darren7753/vidio_google_play_store_reviews"
name: "vidio_google_play_store_reviews"
description: "284K Google Play reviews of Indonesia's Vidio app, scraped daily and labeled by an open Indonesian LLM (Sahabat-AI) on free GPUs. Parquet, DuckDB, GitHub Actions and Streamlit, with no paid APIs."
readmeQualityOk: true
url: "https://github.com/darren7753/vidio_google_play_store_reviews"
homepage: "https://vidioreviews.streamlit.app/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["analytics-engineering", "app-reviews", "data-engineering", "data-pipeline", "duckdb", "etl", "github-actions", "google-play", "indonesian", "kaggle"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-03-27T13:34:17Z"
lastCommitAt: "2026-12-21T14:43:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 58
maintainers: ["darren7753"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbc8f1a291bd69368d4e22e031f892021becb4dcceb8bda391dfc6d56c76c949/darren7753/vidio_google_play_store_reviews"
---

# Vidio Google Play Reviews

**What 284,000 reviews say about Indonesia's Vidio app: scraped every day, read by an Indonesian language model, and shown in a live dashboard.**

## Why I built it

[Vidio](https://www.vidio.com/) is one of Indonesia's biggest streaming apps, and I interned there. Its Google Play page says **4.39 stars**. But people who take the time to *write* something give it **2.60** on average, and I wanted to know what they were trying to say.

I built the first version in 2023 with GPT-3.5 and MongoDB. It worked until GitHub switched the schedule off for inactivity, and I left it there. In December 2026 I rebuilt it from scratch, with three rules: **it runs by itself, it costs nothing, and it doesn't depend on a paid API.**
