---
repo: "brentp/vcfexpress"
name: "vcfexpress"
description: "expressions on VCFs"
readmeQualityOk: true
url: "https://github.com/brentp/vcfexpress"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 95
forks: 4
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2024-04-15T13:20:04Z"
lastCommitAt: "2026-12-16T01:06:48Z"
lastReleaseAt: "2026-09-25T15:46:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 35
maintainers: ["brentp", "Copilot", "BenjaminDEMAILLE"]
openGraphImageUrl: "https://opengraph.githubassets.com/1515418d4cfba0a3b49e3f3b3a6d42ec1f5fdf1806433d22a2fa9120cd17e15c/brentp/vcfexpress"
discussionCount: 1
---

# vcfexpress

> **Caution**
>
> While the output of vcfexpress is tested and reliable, the error messages might be lacking. Please [report](https://github.com/brentp/vcfexpress/issues).

`vcfexpress` is a Rust library and CLI tool for evaluating user-defined **JavaScript** expressions (powered by **JavaScriptCore**) to filter, modify, and format VCF/BCF files.

- **Drop-in Rust library**: Use `Engine` and `EngineBuilder` to evaluate JS expressions directly on your own `rust_htslib::bcf::Record` stream.
- **CLI**: Filter VCF/BCF files, set INFO fields, run prelude scripts, and output custom text formats with JavaScript template literals.
- **Fast native builds**: Uses a thin, zero-dependency `jsc` sub-crate linking the system `JavaScriptCore` framework on macOS and `libjavascriptcoregtk-4.1` on Linux (no GTK/WebKit GUI dependencies).

See [js-api.md](https://github.com/brentp/vcfexpress/blob/HEAD/js-api.md) for the full JavaScript and Rust library API reference.

# Rust Library Usage

Add `vcfexpress` with `default-features = false` to avoid pulling in CLI-only dependencies (`clap`, `env_logger`, `mimalloc`):
