---
repo: "qzhou711/robodaily"
name: "robodaily"
description: "Every morning RoboDaily reads the new arXiv announcement (all of cs.RO, plus cs.CV / cs.LG / cs.AI papers matching embodied keywords) and Hugging Face Daily Papers. A local LLM screens about 170 candidates, reads the first pages of the top 36, and publishes a static page with the 10 best."
readmeQualityOk: true
url: "https://github.com/qzhou711/robodaily"
homepage: "https://daily.leanrobo.com/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [73, 23]
topics: ["agentic-ai", "embodied-ai", "robot", "robotics"]
stars: 92
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-12-12T03:52:30Z"
lastCommitAt: "2026-12-16T01:06:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 17
maintainers: ["qzhou711"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1493469282/d8537f08-6d1b-48ec-ba15-ef0ffe0a86d3"
---

# RoboDaily

**Ten embodied-AI papers a day, each with its Figure 1, three sentences and a transparent score.** → https://daily.leanrobo.com

[中文说明](https://github.com/qzhou711/robodaily/blob/HEAD/README_zh.md) · Sister project: [RoboFig](https://github.com/qzhou711/robofig), a gallery of robotics "Figure 1"s.

Every morning RoboDaily reads the new arXiv announcement (all of cs.RO, plus cs.CV / cs.LG / cs.AI papers matching embodied keywords) and Hugging Face Daily Papers. A local LLM screens about 170 candidates, reads the first pages of the top 36, and publishes a static page with the 10 best.

- **One issue every arXiv day**: 10 picks plus 10 "also worth a look", each with Figure 1, a one-line takeaway and problem / idea / result in English and Chinese
- **A score you can audit**: every number on the card comes from the table below, nothing hidden
- **Weekly issue** every Saturday, re-ranked head to head
- **Search** the whole archive by title, institution or topic, with "similar papers" from embeddings
- **Static site**: no database or API at request time; the LLM runs on one local GPU

## Screenshots

| Weekly issue | Search with similar papers |
|---|---|
|  |  |
