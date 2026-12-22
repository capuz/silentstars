---
repo: "hasenbanck/sevenz-rust2"
name: "sevenz-rust2"
description: "Rust native 7z compressor / decompressor"
readmeQualityOk: true
url: "https://github.com/hasenbanck/sevenz-rust2"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 136
forks: 40
openIssues: 4
closedIssues: 37
watchers: 1
contributors: 28
recentReleases: 0
createdAt: "2025-02-23T06:57:22Z"
lastCommitAt: "2026-12-22T20:11:45Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 46
maintainers: ["hasenbanck", "jhumlick", "leehunz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cdc9641e730ff376397320da66e39a22e11630e6e7ef4140cb646161285d4b18/hasenbanck/sevenz-rust2"
---

This project is a 7z compressor/decompressor written in pure Rust.

This is a fork of the original, unmaintained sevenz-rust crate to continue the development and maintenance.

## Supported Codecs & filters

| Codec       | Decompression | Compression |
|-------------|---------------|-------------|
| COPY        | ✓            | ✓          |
| LZMA        | ✓            | ✓          |
| LZMA2       | ✓            | ✓          |
| BROTLI (*)  | ✓            | ✓          |
| BZIP2       | ✓            | ✓          |
| DEFLATE (*) | ✓            | ✓          |
| PPMD        | ✓            | ✓          |
| LZ4 (*)     | ✓            | ✓          |
| ZSTD (*)    | ✓            | ✓          |

(*) Require optional cargo feature.
