---
repo: "RapidAI/RapidDoc"
name: "RapidDoc"
description: "A high-performance, open-source PDF data extraction tool. An all-in-one open-source, high-performance data extraction tool that converts complex PDF documents into Markdown and JSON formats, using onnx models."
originalDescription: "A high-performance, open-source PDF data extraction tool.   一站式开源高性能数据提取工具，将复杂 PDF 文档转换为 Markdown 和 JSON 格式，使用onnx模型。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/RapidAI/RapidDoc"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [58, 39]
topics: ["ocr", "onnx", "parser", "pdf", "pdf-converter", "pdf-parser", "python"]
stars: 312
forks: 50
openIssues: 8
closedIssues: 48
watchers: 10
contributors: 7
recentReleases: 0
createdAt: "2025-08-23T19:51:12Z"
lastCommitAt: "2026-12-28T14:39:07Z"
lastReleaseAt: "2026-03-29T11:55:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 38
maintainers: ["hzkitty"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f2df6b3e7724ad69edf1f198f89610b7348cf6fae24937071d7db22d6959bcd/RapidAI/RapidDoc"
discussionCount: 1
---

## 😺 Project Introduction

**Python 0.9.15 · Native SDK 0.1.3**

RapidDoc is a lightweight open-source document parsing framework developed based on [MinerU](https://github.com/opendatalab/MinerU). It can convert PDF and Office documents into **Markdown and JSON**.

PDF parsing uses a Pipeline architecture that integrates layout analysis, text recognition, formula recognition, table structure recovery, and reading order reconstruction. The default models are based on ONNX Runtime inference and support CPU, CUDA, DirectML, and WebGPU.

## 👏 Project Features

- **Born-digital and scanned PDFs** · Can directly extract the PDF text layer, or recognize text in scanned pages and images via [RapidOCR](https://github.com/RapidAI/RapidOCR).
- **Multi-column documents** · Restores reading order based on layout regions, preserving the relationships among titles, body text, images, and captions.
- **Formulas and tables** · Converts inline and display formulas to LaTeX, and recognizes ruled tables, borderless tables, and merged cells.
- **Native Office parsing** · Directly reads DOC/DOCX, XLS/XLSX, and PPT/PPTX files without requiring LibreOffice or loading recognition models.
