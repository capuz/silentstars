---
repo: "lw-xiong/TingDongLe"
name: "TingDongLe"
description: "Chinese university PDFs into clean Markdown for LLM input — one Rust binary, optional OCR, no Python, no network."
readmeQualityOk: true
url: "https://github.com/lw-xiong/TingDongLe"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["chinese", "markdown", "ocr", "pdf", "pdf-to-markdown", "rust", "chinese-pdf", "cli", "document-parsing", "llm"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-20T09:16:52Z"
lastCommitAt: "2026-12-28T16:10:03Z"
lastReleaseAt: "2026-10-20T09:33:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 22
maintainers: ["lw-xiong"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a36ed21ce3a7af77e9b3e74e38419cf22cf089d7a92b1a32c5c4bef63cfa473/lw-xiong/TingDongLe"
promoted: true
---

# TingDongLe

**Chinese university PDFs into clean Markdown for LLM input — one Rust binary, no Python, no network.**

TingDongLe (听懂了, "got it") converts messy Chinese university PDFs — lecture
slides, textbooks, forms — into Markdown you can paste into an LLM. Chinese and
English text, punctuation, numbers and technical terms stay intact; reading
order and ruled tables are reconstructed; broken line wraps are repaired. A text
PDF costs ~18 MB of memory and converts in under a second; scanned pages need
`--ocr`, which costs ~240 MB while it runs.

## Usage

```sh
tingdongle lecture_slides.pdf                       # writes lecture_slides.md beside the input
tingdongle textbook_chapter1.pdf -o cleaned_notes.md
tingdongle document.pdf --stdout                    # print instead of writing a file
tingdongle document.pdf --force                     # overwrite an existing output file
tingdongle document.pdf --verbose                   # per-page diagnostics on stderr
tingdongle scanned.pdf --ocr                        # also transcribe scanned pages
```
