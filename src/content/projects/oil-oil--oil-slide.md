---
repo: "oil-oil/oil-slide"
name: "oil-slide"
description: "AI presentation generator for agents: designs the whole deck as images first, then rebuilds every slide as editable HTML and native PPTX. Also 3:4 Xiaohongshu carousels. First produce the full design draft, then turn it into an editable PPT. Web app: slide.oiloil.org"
originalDescription: "AI presentation generator for agents: designs the whole deck as images first, then rebuilds every slide as editable HTML and native PPTX. Also 3:4 Xiaohongshu carousels. 先出整套设计稿，再变成能改字的 PPT。Web app: slide.oiloil.org"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/oil-oil/oil-slide"
homepage: "https://slide.oiloil.org"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [66, 24]
topics: ["agent-skills", "ai-design", "claude-code", "codex", "deepseek-harness", "pptx", "presentation", "slides", "ai-presentation", "ai-slides"]
stars: 338
forks: 31
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-27T17:43:54Z"
lastCommitAt: "2026-12-16T01:07:16Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 22
maintainers: ["oil-oil"]
openGraphImageUrl: "https://opengraph.githubassets.com/91225f0849e23f6fc39d446822d84b1b19ac341751f3abe60bc4e8d7b50e95b7/oil-oil/oil-slide"
---

**Oil Slide** is a presentation Skill for AI Agents. It first draws the entire design draft like a designer (a 16:9 presentation, or 3:4 Xiaohongshu image-text posts). After you confirm the direction, it restores each page as a web slide where the text can be edited directly, and exports a native `.pptx` when needed.

> **Don't want to install anything?** Open **[slide.oiloil.org](https://slide.oiloil.org/?utm_source=github&utm_medium=readme)** and make a deck in the browser with one sentence: pick a visual style first, then download the PPTX or the full set of images. New accounts get 100 credits.

```bash
npx skills add oil-oil/oil-slide
```

**Works with:** Claude Code, Codex, Cursor, Antigravity, OpenCode, DeepSeek Harness ([dsh plugin](https://github.com/oil-oil/oil-slide/blob/HEAD/dsh-plugin/README.md)), and any Agent that supports `SKILL.md`.

Each page above is a screenshot of a restored web slide, and all the text can be edited directly.
