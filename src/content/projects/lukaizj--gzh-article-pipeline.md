---
repo: "lukaizj/gzh-article-pipeline"
name: "gzh-article-pipeline"
description: "End-to-end WeChat Official Account AI pipeline: high-eCPM/CTR topic gating, 21:9 cover generation, 9-point offline QA, draft push & keyless analytics | WeChat Official Account creation-and-publishing loop Skill"
originalDescription: "End-to-end WeChat Official Account AI pipeline: high-eCPM/CTR topic gating, 21:9 cover gen, 9-point offline QA, draft push & keyless analytics | 微信公众号创作发布闭环 Skill"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lukaizj/gzh-article-pipeline"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-writing", "antigravity", "automation", "gemini", "markdown-to-html", "wechat-mp", "wechat-official-account", "ai-agent", "claude-code", "codex"]
stars: 29
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-26T02:46:53Z"
lastCommitAt: "2026-12-01T11:57:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 32
maintainers: ["lukaizj"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f8265fc5b2d01ef2e61182ad4c47ebf4f6674545f349cfb27f2c643c89438cb/lukaizj/gzh-article-pipeline"
---

# GZH Article Pipeline

---

## Real Results (Showcase)

The pipeline directly generates and pushes **real draft articles** to the WeChat Official Account backend (not concept mockups; they stay in the draft box and are never mass-sent).

---

## Features

- **Three-track smart topic selection & title gating (new Mode C: cross-platform hot-search topic picking)**: supports three modes: 'autonomous planning / direct link input / **cross-checking multiple platforms' hot-search lists to pick 小绿书 topics**'. It automatically checks recent project activity to avoid promoting stale repos, selects topics in high-`eCPM` categories, and forbids double-posting the same topic on the same day. Long-form titles get four-dimension scoring (`<= 26` characters; scores `< 75` are sent back for revision). Image-post titles are locked to `<= 20` characters with zero jargon.
- **Natural human tone, de-AI-ified writing**: removes synonym-rotation tics, fake colloquial filler, and 'fake academic' template slogans. It advances in the order of real tested diary entries while fully preserving the `01/02/03` reading rhythm of 橄榄手记 on mobile.
