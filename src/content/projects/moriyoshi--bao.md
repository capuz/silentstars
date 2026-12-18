---
repo: "moriyoshi/bao"
name: "bao"
description: "Convert your C/C++/Rust library into a go-gettable form"
readmeQualityOk: true
url: "https://github.com/moriyoshi/bao"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["clang", "cplusplus", "golang", "rust"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-11-08T03:43:18Z"
lastCommitAt: "2026-12-18T05:43:14Z"
lastReleaseAt: "2026-11-18T03:24:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["moriyoshi"]
openGraphImageUrl: "https://opengraph.githubassets.com/baf3bae9793062dab4a63b4efc07dce461295f5ace8120f31caa6206b3432147/moriyoshi/bao"
---

# Bao

Bao translates native C/C++/Rust object code into `.syso` packages that stock Go can
link without cgo or a consumer C compiler. Its primary examples are small Rust static libraries
using macOS frameworks, with no third-party Rust crates; see [examples](https://github.com/moriyoshi/bao/blob/HEAD/examples/README.md).

The maintained Darwin path targets macOS/arm64 and macOS/amd64 with Go 1.26.11. It preserves Rust
unwinding, thread-local storage and destructors, native initializers, imported
system functions/data, and native section alignment. Library developers can generate
typed assembly bindings or expose addresses for PureGo runtime registration;
see [function bindings and DWARF inference](#function-bindings-and-native-debug-stripping). Library producers need Rust and Apple's SDK/linker. The translator
itself is pure Go, has no module dependencies, and embeds small native runtime
objects built from the included Apache-2.0 sources.
