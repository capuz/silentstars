---
repo: "snowlark-browser/snowlark"
name: "snowlark"
description: "Snowlark: a fast, private web browser for Windows and Linux"
readmeQualityOk: true
url: "https://github.com/snowlark-browser/snowlark"
homepage: "https://snowlark.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["browser", "web", "linux", "windows"]
stars: 17
forks: 1
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-19T10:23:42Z"
lastCommitAt: "2026-11-30T15:17:03Z"
lastReleaseAt: "2026-11-27T07:29:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 51
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/9dc72c61efb0b48e33fcfbf106fc814e95aa0bb46f45a8e7514c38441fd71e9f/snowlark-browser/snowlark"
---

# Snowlark

Snowlark is a fast, private web browser for Windows and Linux, written in Rust and built from the web's
specifications. More at [snowlark.org](https://snowlark.org).

Where a proven component exists as a library, Snowlark uses it:

- JavaScript: [V8](https://v8.dev)
- CSS parsing and style: [Stylo](https://github.com/servo/stylo)
- HTML parsing: [html5ever](https://github.com/servo/html5ever); URLs: [rust-url](https://github.com/servo/rust-url)
- Flex and grid layout: [Taffy](https://github.com/DioxusLabs/taffy)
- WebGL: [ANGLE](https://chromium.googlesource.com/angle/angle)
- Web font sanitizing: [OTS](https://github.com/khaledhosny/ots), before any font reaches the system's font stack
- Content blocking: [adblock-rust](https://github.com/brave/adblock-rust)
- Images: decoded in Rust ([png](https://crates.io/crates/png), [zune-jpeg](https://crates.io/crates/zune-jpeg),
  [gif](https://crates.io/crates/gif), [image-webp](https://crates.io/crates/image-webp)), AVIF through
  [CrabbyAvif](https://github.com/webmproject/CrabbyAvif) with [dav1d](https://code.videolan.org/videolan/dav1d),
  colour profiles applied with [qcms](https://crates.io/crates/qcms)
- Drawing, text…
