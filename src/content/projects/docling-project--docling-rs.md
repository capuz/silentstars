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
stars: 206
forks: 56
openIssues: 3
closedIssues: 729
watchers: 2
contributors: 37
recentReleases: 10
createdAt: "2026-06-27T16:51:49Z"
lastCommitAt: "2027-01-02T10:41:39Z"
lastReleaseAt: "2027-01-01T15:27:07Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 100
undervaluedScore: 35
maintainers: ["artiz", "github-actions[bot]", "lurui1997"]
openGraphImageUrl: "https://opengraph.githubassets.com/db1d2136fb95d8921df0f7de9228f28f40c090571fc39a4dbc3218c09502d829/docling-project/docling.rs"
fundingLinks: ["GITHUB:https://github.com/artiz", "BUY_ME_A_COFFEE:https://buymeacoffee.com/artiz_dev"]
discussionCount: 5
---

# docling.rs

**docling.rs** converts documents — PDF, Office, HTML, scans, audio — into
Markdown, docling JSON and the other shapes an LLM or a RAG pipeline can
read. It is a Rust port of
[docling](https://github.com/docling-project/docling), started at IBM Research
and now an LF AI & Data project: the same output from one static binary — byte
for byte on most Office, HTML and other declarative files, scored against
docling's own groundtruth on PDF
([the numbers](#conformance-with-python-docling)). No Python, no PyTorch.

Pulling text out of a PDF is easy. Keeping its *structure* — headings in
order, tables as tables, scanned pages read — takes layout analysis, table
recognition and OCR. docling has the models for that, and a Python stack to
match. docling.rs runs the same models from a single binary: a PDF converts
14.5× faster than in a default docling install at an eighth of the memory
(4.6× against a CPU-only one), Office and HTML 6–30× faster
([measured](#performance)), and tables survive — cell recall 0.96 where
MarkItDown gets 0.28 ([measured](#conformance-with-microsoft-markitdown)).
