---
repo: "BlackishGreen33/Feishu-NextJS-Blog"
name: "Feishu-NextJS-Blog"
description: "A blog implemented with Next.js + Feishu API"
originalDescription: "使用 Next.js + Feishu API 實現的博客"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/BlackishGreen33/Feishu-NextJS-Blog"
homepage: "https://blog.blackishgreen.dpdns.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["nextjs", "tailwindcss", "feishu-api", "feishu-doc", "blog", "typescript"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-07-25T09:47:26Z"
lastCommitAt: "2026-12-29T17:37:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 64
maintainers: ["BlackishGreen33"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b2b97655a99bce75395067b838c26fcab084f59c8e400f89e8288f2b6194098/BlackishGreen33/Feishu-NextJS-Blog"
discussionCount: 1
---

Traditional Chinese · <a href="./README.zh-CN.md">Simplified Chinese</a> · <a href="./README.en.md">English</a>

  A multilingual content site example built on Next.js, using a Feishu knowledge base as its content source. It uses a 'sync then render' approach rather than embedding Feishu pages directly in the frontend.

  ·
  ·
  ·
  ·
  ·

> **Important**
>
> The core design of this project is `Feishu Wiki / Docx -> Markdown + Article JSON + Assets -> Next.js Rendering`. Content is first synced and normalized, then handed to the site for rendering, rather than embedding Feishu pages directly into the frontend.

## Why this project

Most sites that use a document platform as their content source eventually run into several problems:

- Embedding third-party documents directly in the frontend limits SEO, style control, and loading experience
- Content structure is scattered across different pages, so the home page, list pages, and detail pages struggle to share one data model
- Images, attachments, frontmatter, internal links, and multilingual routing are often not properly normalized
