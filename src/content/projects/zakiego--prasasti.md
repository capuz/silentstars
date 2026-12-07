---
repo: "zakiego/prasasti"
name: "prasasti"
description: "Fast text extraction from documents (PDF, plain text, more coming) with a Rust core, for Python, Node.js and Rust"
readmeQualityOk: true
url: "https://github.com/zakiego/prasasti"
homepage: "https://prasasti.zakiego.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T01:01:46Z"
lastCommitAt: "2026-12-07T12:35:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 40
maintainers: ["zakiego"]
openGraphImageUrl: "https://opengraph.githubassets.com/668679d90729fd3b5476b3495404056077f0dbef42bdb80833e5bf23c299ef83/zakiego/prasasti"
---

# prasasti

Fast text extraction from documents, with a Rust core and bindings for Python and Node.js. One API for every format; the format is detected from the file's content.

Prasasti are the stone inscriptions of the Indonesian archipelago, its oldest written documents.

| Format | Rust crate | Status |
|---|---|---|
| PDF | `prasasti-pdf` | text extraction, page count, decryption, recovery |
| Plain text | `prasasti-txt` | UTF-8, UTF-16 and Windows-1252 detection |
| More (DOCX, HTML, ...) | `prasasti-*` | planned |

The `prasasti` package includes every format. Each format is also its own Rust crate, for when you only need one.

PDF engine highlights:

- Text in reading order: two-column layouts, tables row by row, content streams written out of order, and words placed without space characters
- Opens encrypted files (RC4, AES-128, AES-256) and damaged ones (broken or missing cross-reference tables, truncated files)
- Zero-copy loading through a memory map, lazy object parsing, a font cache shared across pages
- Optional page-parallel extraction
- MIT or Apache-2.0, no C dependencies, no AGPL engine underneath
