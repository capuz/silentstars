---
repo: "Velli20/safe-pdf"
name: "safe-pdf"
description: "A PDF reader and renderer"
readmeQualityOk: true
url: "https://github.com/Velli20/safe-pdf"
homepage: "https://velli20.github.io/safe-pdf"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["graphics", "pdf", "pdf-viewer", "rust", "pdf-engine", "pdf-extraction", "pdf-parser", "pdf-reader", "adobe"]
stars: 53
forks: 7
openIssues: 135
closedIssues: 410
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-04-21T17:35:35Z"
lastCommitAt: "2026-12-29T11:56:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 54
maintainers: ["Velli20"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce42593dc7142fb65e87c0c489ad87bf9ee27c51e53e821431eb79a45fd8dd54/Velli20/safe-pdf"
---

# safe-pdf

Safe-PDF is a PDF reader and renderer written entirely in safe Rust: `unsafe` is forbidden, and
`unwrap`, `expect`, `panic!` and unchecked indexing are denied workspace-wide. A malformed or hostile
document produces an error, not a crash. That makes it a fit for processing untrusted PDFs, on
native targets and in the browser through WebAssembly.

The project is pre-alpha: APIs change quickly and rendering coverage is still growing. Rendering is
compared against PDFium on the PDFium and pdf.js test corpora on every push to `main`; the results
are published at <https://velli20.github.io/pdf-conformance/>.
