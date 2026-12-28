---
repo: "victornoleto/books-extract"
name: "books-extract"
description: "Extract and distill knowledge from a folder of PDF books into AI-optimized markdown (Docling + a pluggable LLM CLI; single-pass, map-reduce, and outline-driven per-chapter modes)."
readmeQualityOk: true
url: "https://github.com/victornoleto/books-extract"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["anthropic", "cli", "docling", "knowledge-extraction", "llm", "pdf", "python", "summarization"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-05T11:03:44Z"
lastCommitAt: "2026-12-28T13:48:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 12
maintainers: ["victornoleto"]
openGraphImageUrl: "https://opengraph.githubassets.com/11f0ebe6f101a4806272e4ee7b1ee4a1bad486187dc83da68a547aeebb74bb89/victornoleto/books-extract"
---

# books-extract

Turn a folder of PDF books into **AI-optimized knowledge**. `books-extract` reads every
PDF in a folder, extracts its text/figures/tables, and uses an LLM to distill each book into
a dense, faithful markdown document — then keeps a master `SUMMARY.md` index of the whole
library.

It works for **any genre** (history, business, science, philosophy, technical) and runs the
LLM step through an **agent CLI you already use** — `opencode`, `claude`, or `codex` — so
there are **no API keys to manage**.

> Scanned / image-only PDFs are detected and skipped, unless you pass `--ocr` (Docling only, slow).

---

## How it works

1. **Scan** the input folder for PDFs and compute a content hash for each (for dedup).
2. **Extract** text, figures and tables from each PDF (Docling, with a PyMuPDF fallback).
3. **Distill** the extracted text into `<slug>.md` via your chosen LLM provider.
4. **Index** every book into `SUMMARY.md` — a mechanical navigation map (no LLM).

Everything is written *inside your input folder*, under `books-extract/`:
