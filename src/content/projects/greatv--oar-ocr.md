---
repo: "GreatV/oar-ocr"
name: "oar-ocr"
description: "A native Rust toolkit for OCR, document layout analysis, and vision-language document understanding."
readmeQualityOk: true
url: "https://github.com/GreatV/oar-ocr"
homepage: "https://ocrit.oar.guru/image-to-markdown/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 215
forks: 36
openIssues: 1
closedIssues: 22
watchers: 4
contributors: 10
recentReleases: 0
createdAt: "2025-07-31T06:51:21Z"
lastCommitAt: "2026-11-30T12:38:58Z"
lastReleaseAt: "2026-01-05T23:49:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 43
maintainers: ["GreatV", "dependabot[bot]", "gthomas2"]
openGraphImageUrl: "https://opengraph.githubassets.com/042521cd257877c372613444ff2a70c1a9e6557ce41983ee80d7839e91474f50/GreatV/oar-ocr"
discussionCount: 2
---

# OAR-OCR

A native Rust toolkit for OCR, document layout analysis, and vision-language document understanding.

## Highlights

- End-to-end text detection and recognition with PP-OCR models, including PP-OCRv6.
- Document structure analysis for layout, tables, formulas, seals, orientation, and rectification.
- Native Candle inference for compact document VLMs through the `oar-ocr-vl` crate.
- CPU and GPU execution, model auto-download, and in-memory ONNX model loading.
- Any supported VLM loads by its Hugging Face model ID and downloads on first use.
- One documented [page JSON format](https://github.com/GreatV/oar-ocr/blob/HEAD/docs/page-format.md) from both the classic and vision-language pipelines.
- The `oar` command-line tool for OCR, structure analysis, and VLM parsing of images and PDFs.

## Quick Start

### Command line

Install the standalone tool with `cargo install oar-ocr-cli` (or add `--features cuda`). Inputs can be images or PDFs. Models download automatically; `auto` selects an available compiled device.
