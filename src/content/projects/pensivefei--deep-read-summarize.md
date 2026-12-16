---
repo: "PensiveFei/deep-read-summarize"
name: "deep-read-summarize"
description: "Deep-reading plugin for DSH: book reading, paper reading, video summaries, and web page summaries, turned into structured Markdown reading notes. English: deep reading & summarization for DSH — books, papers, videos and web pages into structured Markdown notes."
originalDescription: "DSH 精读插件：书籍精读、论文精读、视频总结、网页摘要 → 结构化 Markdown 读书笔记。English: deep reading & summarization for DSH — books, papers, videos and web pages into structured Markdown notes."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/PensiveFei/deep-read-summarize"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai-agent", "content-summarization", "deepseek", "pipeline", "workflow", "dsh-plugin"]
stars: 90
forks: 8
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2026-08-18T17:10:00Z"
lastCommitAt: "2026-12-16T14:45:00Z"
lastReleaseAt: "2026-09-28T12:36:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 37
maintainers: ["PensiveFei", "dependabot[bot]", "Zyx-A"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1338654346/cc48ef50-1c22-472d-acb4-3675a11aabaf"
discussionCount: 1
---

# deep-read-summarize

[English](https://github.com/PensiveFei/deep-read-summarize/blob/main/README.en.md) | Simplified Chinese

Turns papers, books, videos, blog posts, code repositories, or web pages into **Markdown notes you can keep reading, editing, and referring back to**.

This is a third-party deep-reading plugin that runs in [DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness). It tries to fetch the full text of a source, reads long content in chunks, and then merges the results into structured notes with YAML frontmatter. You can put the output into Obsidian, Notion, Logseq, or other Markdown tools.

[See real notes first](#看看笔记) · [Installation and first use](#开始使用) · [How far the results can be trusted](#结果能信到什么程度) · [Common configuration](#常用配置)

> AI notes may omit or misread the original. Treat them as a starting point for assisted reading. Key facts and quotes must still be checked against the source.
