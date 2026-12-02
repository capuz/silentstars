---
repo: "veripublica/epubveri"
name: "epubveri"
description: "Pure-Rust EPUB validator — a fast, JVM-free, embeddable alternative to epubcheck"
readmeQualityOk: true
url: "https://github.com/veripublica/epubveri"
homepage: "https://veripublica.github.io/epubveri/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cli", "ebook", "ebook-tools", "epub", "epub-validator", "epub3", "epubcheck", "rust", "validator", "veripublica"]
stars: 28
forks: 0
openIssues: 0
closedIssues: 152
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-07-01T07:02:33Z"
lastCommitAt: "2026-12-02T09:26:40Z"
lastReleaseAt: "2026-07-11T22:30:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 43
maintainers: ["bariskayadelen"]
openGraphImageUrl: "https://opengraph.githubassets.com/92fb0676b610a9076ae286504e63d5d9041fded2e20b0736722b662cbe05a973/veripublica/epubveri"
fundingLinks: ["GITHUB:https://github.com/bariskayadelen", "BUY_ME_A_COFFEE:https://buymeacoffee.com/kayadelenium"]
---

# epubveri

epubveri checks an EPUB file against the EPUB specification and tells you what is wrong with it and where. It does the same job as W3C's [epubcheck](https://github.com/w3c/epubcheck) and reports the same message IDs, so its output will look familiar if you know that tool. epubcheck needs Java. epubveri doesn't: it's a small program written in Rust, and it also runs in a web browser, where your book never leaves the page.

I built it for people who make ebooks, and for software that has to check them, such as editors and conversion pipelines, where shipping a Java runtime is a problem.

To check a book right now, [try it in your browser](https://veripublica.github.io/epubveri/). If you edit in Sigil or calibre, my plugins for [Sigil](https://github.com/veripublica/sigil-plugins) and [calibre](https://github.com/veripublica/calibre-plugins) run it for you. Otherwise download the program from the [releases page](https://github.com/veripublica/epubveri/releases) ([step by step](https://github.com/veripublica/epubveri/blob/HEAD/docs/USAGE.md)) or install it with Rust:

```sh
cargo install epubveri
```

Then point it at a book:
