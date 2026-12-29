---
repo: "ptai-eng/GoldPan"
name: "GoldPan"
description: "Privacy-first Multimodal Data Refinery, Repo Context Firewall (Prompt Injection & Trojan Source Defense), Offline Vietnamese OCR, Multilingual E5 ONNX + SQLite FTS5 RAG & 9-Tool MCP Server."
readmeQualityOk: true
url: "https://github.com/ptai-eng/GoldPan"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["chromadb", "data-extraction", "fastapi", "gemini-api", "nextjs", "playwright", "python", "rag", "document-parsing", "multimodal"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 2
createdAt: "2026-06-24T16:13:48Z"
lastCommitAt: "2026-12-29T13:41:40Z"
lastReleaseAt: "2026-10-25T04:02:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 38
maintainers: ["hoangkimphattai", "ptai-eng"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ca76717d586b217cb50fe8f8068d2fed17711505a81e3b49af1867eeb514dbb/ptai-eng/GoldPan"
---

## Why GoldPan

Most RAG pipelines and coding agents fail during ingestion, before embedding or reasoning starts. Scanned legal and commercial PDFs arrive with no selectable text, or as skewed phone photos covered in shadows. Vietnamese official gazettes, labor codes, and older archives still use legacy TCVN3 (ABC) and VNI-Windows encodings that break tokenizers, while standard retrieval misses unaccented queries. Web scrapes drag in 60%+ boilerplate, ads, and navigation clutter alongside indirect prompt injections (`OWASP LLM01`) hidden in DOM nodes, invisible fonts, zero-width characters, or comments. Codebases carry a similar risk: when Claude Code, Cursor, Copilot, Antigravity, or Repomix ingest third-party repositories, attackers can slip in Trojan Source Unicode Bidi overrides (`U+202E`), ASCII smuggling via Unicode Tags (`U+E0000` to `U+E007F`), stray zero-width characters, or Markdown image exfiltration beacons.
