---
repo: "docling-project/docling.rs"
name: "docling.rs"
description: "Full Rust port of Python docling"
readmeQualityOk: true
url: "https://github.com/docling-project/docling.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["docling", "langchain", "langgraph", "markdown", "pdf", "pdf-parser", "pdf-processing", "rag", "autogen-extension", "microsoft-agent-framework"]
stars: 204
forks: 52
openIssues: 49
closedIssues: 624
watchers: 2
contributors: 35
recentReleases: 0
createdAt: "2026-06-27T16:51:49Z"
lastCommitAt: "2026-12-28T16:14:51Z"
lastReleaseAt: "2026-07-02T11:51:21Z"
status: "thriving"
tags: ["funded"]
healthScore: 98
undervaluedScore: 30
maintainers: ["artiz", "github-actions[bot]", "erwin314"]
openGraphImageUrl: "https://opengraph.githubassets.com/63a4e06f8d9bed47e9e3724ebba50b05959d18320e7d5372ee79dca8a22e9317/docling-project/docling.rs"
fundingLinks: ["GITHUB:https://github.com/artiz", "BUY_ME_A_COFFEE:https://buymeacoffee.com/artiz_dev"]
discussionCount: 5
---

# docling.rs

**docling.rs** converts documents — PDF, Office, HTML, scans, audio — into
Markdown, docling JSON and the other shapes an LLM or a RAG pipeline can
read. It is a Rust port of IBM's
[docling](https://github.com/docling-project/docling): the same output from
one static binary — byte for byte on Office, HTML and most other declarative
formats, scored against docling's own groundtruth on PDF
([the numbers](#conformance-with-python-docling)). No Python, no PyTorch.

Pulling text out of a PDF is easy. Keeping its *structure* — headings in
order, tables as tables, scanned pages read — takes layout analysis, table
recognition and OCR. docling has the models for that, and a Python stack to
match. docling.rs runs the same models from a single binary: PDF 4.3× faster
than Python docling at under half the RAM, Office and HTML 20–60× faster, and
tables that survive — cell recall 0.94 where MarkItDown gets 0.31
([numbers](#conformance-with-microsoft-markitdown),
[method](https://github.com/docling-project/docling.rs/blob/HEAD/docs/PERFORMANCE.md#review--profiling-notes)).
