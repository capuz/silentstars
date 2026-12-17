---
repo: "jenh/epub-ocr-and-translate"
name: "epub-ocr-and-translate"
description: "Toolkit to OCR/ingest PDFs & EPUBs, translate via local LLMs, OpenRouter, or Gemini (with cost caps and estimates), and build bilingual PDFs, EPUBs & JSONL."
readmeQualityOk: true
url: "https://github.com/jenh/epub-ocr-and-translate"
homepage: "https://sevenminuteserver.com/post/2019-10-17-machine-translation-on-a-budget-google-colab-and-aws-spot-instances-with-opennmt-py/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["ocr", "translation", "epub", "tesseract", "latex", "markdown", "nlp", "nlp-machine-learning", "bilingual-books", "jsonl"]
stars: 45
forks: 3
openIssues: 1
closedIssues: 7
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-08-10T03:02:30Z"
lastCommitAt: "2026-12-17T22:54:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 39
maintainers: ["jenh"]
openGraphImageUrl: "https://opengraph.githubassets.com/d171872f62274857d949945ec10f3cd0bdce61de9e79624543d87b7089d6b717/jenh/epub-ocr-and-translate"
---

# epub-ocr-and-translate (`eoat` v2)

> **Branch note:** `main` is EOAT v2. The original 2018–2019 OpenNMT-py + bash v1 release remains preserved on `master` / `v1-legacy` (tag `v1.0.0`) and archived under [`legacy/`](https://github.com/jenh/epub-ocr-and-translate/blob/HEAD/legacy/README.md).

**Local-first, zero-cost-friendly toolkit to ingest scanned or digital PDFs/EPUBs, translate them with local LLMs (`llama-server` / Ollama), OpenRouter, any OpenAI-compatible gateway, offline NMT (`ctranslate2`), or Gemini, publish clean EPUB3 and Typst PDFs (including bilingual editions), and export structured JSONL / XML / golden-prompt datasets.**

---

## Install

Requires Python 3.11+ (and `tesseract` only if OCR-ing scanned PDFs—`eoat init --install-ocr` checks, installs/downloads lightweight language packs, and verifies Tesseract automatically).

### Supported Platforms

- **macOS:** Supported natively (`brew install tesseract`).
