---
repo: "averkij/top_papers"
name: "top_papers"
description: "Top ML papers of the week."
readmeQualityOk: true
url: "https://github.com/averkij/top_papers"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
stars: 48
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-09-28T11:57:26Z"
lastCommitAt: "2026-12-16T09:11:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 49
maintainers: ["actions-user", "averkij", "dot"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c0385be3b89a8b9161811f176d1103a0a7c016b934a6de84d4aac54a39ce06e/averkij/top_papers"
---

# 🔥 HF Daily Reviews by @doomgrad

Welcome to the reviews repository for HF Daily Papers! This project gathers insights and reviews of machine learning and AI research papers, and presents them in a creative and informative manner via Claude, GPT-4o, FLUX and others.

👉 [HFday.ru](https://hfday.ru)

🔺 [@doomgrad](https://t.me/doomgrad)

## Features

- 📚 Classification by topics
- 📅 Sorting by publication date and HF addition date
- 🔄 Reviews every 6 hours on weekdays and every 12 hours on weekends
- 💻 Hosted on GitHub
- 🌏 English, Russian, and Chinese
- 📈 Top by week/month (in progress)

## GitHub Actions Deployment

Claude and GPT requests, including structured output and embeddings, use [OpenRouter](https://openrouter.ai/docs/quickstart) through the OpenAI SDK. Set `OPENROUTER_API_KEY` in your local environment and add a repository Actions secret with the same name in GitHub. Both review workflows use this secret; `CLAUDE_KEY` and `OPENAI_KEY` are no longer required.
