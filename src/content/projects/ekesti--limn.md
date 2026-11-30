---
repo: "ekesti/limn"
name: "limn"
description: "Fast, lightweight, zero-dependency, synchronous syntax highlighter with built-in language detection"
readmeQualityOk: true
url: "https://github.com/ekesti/limn"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [38]
topics: ["c", "go", "rust", "syntax-highlighting", "typescript", "zig", "language-detection"]
stars: 13
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-28T20:09:50Z"
lastCommitAt: "2026-11-30T12:36:31Z"
lastReleaseAt: "2026-11-30T10:03:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 40
maintainers: ["so1ve"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f18a563fd3c294cdd2328947d9053596584c71a9895aef72119351ebf19ffa7/ekesti/limn"
---

### limn

Fast, lightweight, zero-dependency, synchronous syntax highlighter with native runtimes for Go, Rust, JS/TS, Zig, and C. Includes [59 languages and 26 themes](https://github.com/ekesti/limn/blob/HEAD/docs/languages.md), built-in language detection, HTML output, and 24-bit ANSI output.

> **Note**
>
> `limn` is a lexical highlighter. It does not build an AST or resolve symbols across scopes; use Tree-sitter or Shiki if you need semantic highlighting or TextMate scope parity.

#### Performance

End-to-end HTML highlighting throughput on ~3-4 KB source files (higher is better; full tokenization numbers up to 1 GB/s and reproduction steps in [`docs/benchmarks.md`](https://github.com/ekesti/limn/blob/HEAD/docs/benchmarks.md)):
