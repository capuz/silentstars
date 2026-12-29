---
repo: "simnalamburt/homebrew-x"
name: "homebrew-x"
description: "My homebrew packages"
readmeQualityOk: true
url: "https://github.com/simnalamburt/homebrew-x"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 117
forks: 4
openIssues: 1
closedIssues: 6
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2021-09-04T13:58:31Z"
lastCommitAt: "2026-12-29T07:59:04Z"
lastReleaseAt: "2023-05-03T20:16:10Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 96
undervaluedScore: 29
maintainers: ["simnalamburt"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5cac272a86cb8c11542dbb00c1f1685eb7f1e45074b6647312197230361b7ce/simnalamburt/homebrew-x"
---

My macOS packages
========

### [gitstatus](https://github.com/simnalamburt/gitstatus)
Patched version of gitstatusd with git reftable support. See
[romkatv/gitstatus#455](https://github.com/romkatv/gitstatus/issues/455) for the
context of this patch.
```bash
brew install simnalamburt/x/gitstatus
export GITSTATUS_DAEMON="$(brew --prefix)/bin/gitstatusd"
```

### [cargo-criterion](https://github.com/bheisler/cargo-criterion)
cargo-criterion is a Plugin for Cargo which handles much of the heavy lifting
for analyzing and reporting on [criterion-rs] benchmarks.
```bash
brew install simnalamburt/x/cargo-criterion
```

[criterion-rs]: https://github.com/bheisler/criterion.rs

### [bunv](https://github.com/aklinker1/bunv)
Corepack for Bun. PoC for implementing version management inside bun itself.
```bash
brew install simnalamburt/x/bunv
```

### [input-source](https://github.com/simnalamburt/macos-input-source)
Tiny input source manager for macOS.
```bash
brew install simnalamburt/x/input-source
```

### [jaso](https://github.com/cr0sh/jaso)
Normalizes filenames to Unicode NFC and is faster than convmv(1).
```bash
brew install simnalamburt/x/jaso
```
