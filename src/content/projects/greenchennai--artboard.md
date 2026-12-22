---
repo: "GreenChennai/artboard"
name: "artboard"
description: "HTML Poster Studio: an AI Agent Skill that uses HTML/CSS to draw graphic-design-grade posters, KV visuals, Xiaohongshu covers, long information images, business cards, tri-fold brochures, and roll-up banners. Playwright renders and exports them as PNG, GIF, MP4, or PDF."
originalDescription: "HTML 海报工作室 —— AI Agent Skill:用 HTML/CSS 绘制平面设计级海报/KV/小红书封面/信息长图/名片/三折页/易拉宝,Playwright 渲染导出 PNG/GIF/MP4/PDF"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GreenChennai/artboard"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [55, 39]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-06T05:29:40Z"
lastCommitAt: "2026-12-22T08:54:33Z"
lastReleaseAt: "2026-12-13T07:45:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 35
maintainers: ["GreenChennai"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2aeca1dd7ac3b67f3cf2d3e7d9d7218b5cfb64298a44012e95c89f47f7b89dd/GreenChennai/artboard"
---

# artboard

A graphic design and code-driven video/animated graphics skill for AI Agents. It writes the standard **HTML/CSS** skeleton and motion, which the standalone rendering engine **[Kiln](https://github.com/GreenChennai/Kiln) v0.17** deterministically exports to nine formats: **PNG / JPG / GIF / MP4 / SVG / PDF / EPS / AI / PPTX**.

It splits a commercial finished piece into two decoupled tracks:

- **Code-based skeleton and motion**: text, grids, design tokens, vector graphics, and timeline animations are all coded. The same source file produces identical export results every time, can be checked by machine, diffed, and revised at specific points in seconds.
- **Collaboration on visual assets**: character illustrations, key visuals, and photographic background images are supplied by AI image generation or licensed stock libraries. When the environment can generate images, it is called automatically. When it cannot, it outputs bilingual Chinese-English prompt cards, which are composited seamlessly once returned.

The entry routing and the five minimal physical/factual baselines are in [SKILL.md](https://github.com/GreenChennai/artboard/blob/HEAD/SKILL.md).
