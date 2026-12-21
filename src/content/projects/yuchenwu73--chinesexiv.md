---
repo: "yuchenwu73/chinesexiv"
name: "chinesexiv"
description: "A skill for translating arXiv papers into Chinese PDFs. Dual engine: local xelatex and online compilation."
originalDescription: "把 arXiv 论文翻译为中文 PDF 的 skill。本地 xelatex + 在线编译双引擎。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yuchenwu73/chinesexiv"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["academic-research", "agent-skills", "arxiv", "chinese", "claude-code", "codex", "latex", "paper-translation", "pdf-translation", "xelatex"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-15T19:01:05Z"
lastCommitAt: "2026-12-21T19:45:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 40
undervaluedScore: 14
maintainers: ["yuchenwu73"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0cf40537f13ed4fcabb91536fe924809f56c2b2929204dbee97cea0798ac84e/yuchenwu73/chinesexiv"
---

# ChineseXiv

**Give an arXiv link, ID, or title, and get a Chinese translation and an English original PDF for side-by-side reading.** ChineseXiv uses the current conversation model to translate the LaTeX source, preserving formulas, citations, figures, and an editable translation draft. It supports Claude Code, Codex, and other tools compatible with Agent Skills.

[Quick start](#快速开始) · [Installation](#安装) · [Usage examples](#使用示例) · [Compilation engines](#编译引擎) · [FAQ](#常见问题) · [Differences from upstream](#与上游差异)

## Showcase

The Chinese title page and model architecture page of [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Open the image to view formulas, figure captions, and body text.

## Quick start

After installing, simply make your translation request in the conversation.

> Translate the full text of arXiv:1706.03762 into Chinese, including the appendix. Put the Chinese and English PDFs and the source code together in my paper directory.

The first time you use it, send the installation request below to an agent that can read and write local files, or follow the [manual installation](#安装) steps.
