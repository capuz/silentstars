---
repo: "flash-tex/flashtex"
name: "flashtex"
description: "Blazing ⚡️ fast (La)TeX compiler + IDE written in Rust (HackCMU 2026 Winner)"
readmeQualityOk: true
url: "https://github.com/flash-tex/flashtex"
homepage: "https://flash-tex.github.io/flashtex/"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [57, 25]
topics: ["cmu", "compiler", "ide", "latex", "rust", "swift", "tex"]
stars: 104
forks: 4
openIssues: 71
closedIssues: 513
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-09-12T01:40:07Z"
lastCommitAt: "2026-12-24T12:25:51Z"
lastReleaseAt: "2026-09-17T10:55:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 33
maintainers: ["jay3332"]
openGraphImageUrl: "https://opengraph.githubassets.com/13f18bd83d5c32cc052c52fbbc457375000f0765c950ac8d93b1e95101af4a99/flash-tex/flashtex"
---

FlashTeX is a blazing-fast (La)TeX engine written in Rust.
This project actually consists of two things:

- A faithful Rust port of pdfTeX (translated from `pdftex.web`, so its PDFs
  are pdflatex's, byte for byte), with incremental compilation on top: after
  a keystroke only the pages it changes are typeset again
  
- A native, lightweight, and snappy TeX IDE with live previews: a keystroke
  reaches its updated page in milliseconds (a median of 3–11 ms of engine
  time on 10- to 1,000-page articles on an M5 Pro, 12–20 ms on 1,000-page
  documents on a GitHub-hosted M1 VM; see [Benchmarks](#benchmarks)). It pairs with a companion iPad app
  (FlashTeXPad) for inline LaTeX/TiKZ OCR (diagrams included).

**An incremental pdfTeX-compatible engine with a command line, and a native
macOS IDE built on it.**
