---
repo: "cafercangundogdu/tesseract-rs"
name: "tesseract-rs"
description: "Rust binding for Tesseract OCR with built-in compilation of Tesseract and Leptonica libraries."
readmeQualityOk: true
url: "https://github.com/cafercangundogdu/tesseract-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 35
forks: 16
openIssues: 0
closedIssues: 17
watchers: 1
contributors: 6
recentReleases: 5
createdAt: "2024-10-13T13:41:39Z"
lastCommitAt: "2026-11-30T12:34:29Z"
lastReleaseAt: "2026-11-30T10:12:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 63
maintainers: ["cafercangundogdu", "Waquo", "Phil-Fan"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f7646f8ac1560468edd9b58500a3541f1d9985ec1944f48034080f3da5f66d3/cafercangundogdu/tesseract-rs"
discussionCount: 0
---

# tesseract-rs

`tesseract-rs` is a Rust binding for Tesseract OCR with built-in compilation of Tesseract and Leptonica libraries. This project aims to provide a safe and idiomatic Rust interface to Tesseract's functionality while handling the complexity of compiling the underlying C++ libraries.

## Features

- Safe Rust bindings for Tesseract OCR
- Built-in compilation of Tesseract and Leptonica
- Automatic download of Tesseract training data (English and Turkish)
- High-level Rust API for common OCR tasks
- Caching of compiled libraries for faster subsequent builds
- Support for multiple operating systems (Linux, macOS, Windows, FreeBSD)
- Optional embedded tessdata for single-binary deployment

## Installation

Add this to your `Cargo.toml`:

```toml
[dependencies]
tesseract-rs = { version = "0.5.1", features = ["build-tesseract"] }
```

For single-binary deployment with embedded tessdata:

```toml
[dependencies]
tesseract-rs = { version = "0.5.1", features = ["embed-tessdata"] }
```

By default, both English and Turkish tessdata are embedded. To embed only specific languages, set the `TESSERACT_EMBED_LANGUAGES` environment variable during build:
