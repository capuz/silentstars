---
repo: "matyushkin/djvu-rs"
name: "djvu-rs"
description: "Pure-Rust DjVu codec — decode and encode DjVu documents. MIT licensed, no GPL dependencies."
readmeQualityOk: true
url: "https://github.com/matyushkin/djvu-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 23
forks: 5
openIssues: 0
closedIssues: 365
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-04T05:05:22Z"
lastCommitAt: "2026-12-17T11:20:02Z"
lastReleaseAt: "2026-04-06T07:08:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["matyushkin", "djvu-rs-release-matyushkin[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/565ad98ed8a0fb2c5801289f32875754827b6ed6b510c96eeb14701d6b39373e/matyushkin/djvu-rs"
---

# djvu-rs

Read, render, convert, and create DjVu files. Pure-Rust library with a CLI,
WebAssembly, and Python bindings — all published as `djvu-rs`. MIT licensed,
no GPL dependencies, written from the public DjVu v3 specification. Renders
and encodes [1.4–3.8× faster than DjVuLibre](#performance).

| Your task | How |
|-----------|-----|
| Convert DjVu → PDF, EPUB, TIFF, PNG, CBZ | [`djvu render`](https://github.com/matyushkin/djvu-rs/blob/HEAD/docs/cli.md) or [`djvu_to_pdf`](#quick-start) / [`djvu_to_epub`](https://github.com/matyushkin/djvu-rs/blob/HEAD/docs/guide.md#epub-export) / [`djvu_to_tiff`](https://github.com/matyushkin/djvu-rs/blob/HEAD/docs/guide.md#tiff-export) |
| Extract text (plain, hOCR, ALTO XML) | [`djvu text`](https://github.com/matyushkin/djvu-rs/blob/HEAD/docs/cli.md) or [`page.text()`](#quick-start), [`to_hocr` / `to_alto`](https://github.com/matyushkin/djvu-rs/blob/HEAD/docs/guide.md#hocr-and-alto-xml-export) |
| Render pages to RGBA pixels | [`render_pixmap`](#quick-start) — sync, [async](https://github.com/matyushkin/djvu-rs/blob/HEAD/docs/guide.md#async-render), or [parallel](#feature-flags) |
