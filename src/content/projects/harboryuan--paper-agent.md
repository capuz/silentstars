---
repo: "HarborYuan/paper_agent"
name: "paper_agent"
description: "[v2.1.0: UI Update] Your personal AI-powered arXiv digest — fetch, score, summarize, and browse daily papers effortlessly."
readmeQualityOk: true
url: "https://github.com/HarborYuan/paper_agent"
language: "Python"
languages: ["Python"]
languagePcts: [76]
stars: 21
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-19T06:49:31Z"
lastCommitAt: "2026-12-17T22:57:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 43
maintainers: ["HarborYuan"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c84d9e55c86d0b10769355ffa8ca95ece0982df9c25e72c075c0dddfd446cb2/HarborYuan/paper_agent"
---

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **Auto-Fetch** | Pulls new papers from arXiv daily (de-duplicated) |
| 🤖 **Verdict pipeline (Claude)** | ① Screen every new paper's title + abstract into a relevance tier (Haiku) → ② review the relevant ones on the first part of the paper: verdict *Must Read / Worth Reading / Skim / Skip* + relevance · novelty · evidence · reusability + affiliations (Sonnet) → ③ deep-read the Must Read / Worth Reading papers in full: final verdict, TL;DR, paragraph notes, flagged claims |
| 📖 **Bilingual reading page** | `/read/<id>`: the paper paragraph by paragraph — original English on the left, a Chinese gist and full translation on the right; questionable / big claims highlighted in the original with the reason; figures inline (broken TikZ figures and scaled tables cropped from the PDF) |
| ⭐ **Daily Picks** | `/picks`: Must Read / Worth Reading papers by day, with TL;DR, claim flags and project tags |
