---
repo: "kent-tokyo/acorde"
name: "acorde"
description: "Platform-agnostic music score library for Rust and WebAssembly — MusicXML/MIDI/ABC I/O, logical layout, undo/redo command engine"
readmeQualityOk: true
url: "https://github.com/kent-tokyo/acorde"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["midi", "music", "music-notation", "musicxml", "rust", "sheet-music", "wasm", "webassembly"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 174
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-07-26T10:59:48Z"
lastCommitAt: "2026-12-04T03:41:05Z"
lastReleaseAt: "2026-09-26T21:15:41Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["kent-tokyo", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b7f4cd56d2c930758d93eed399657d43cdc946461dfc44ff52c936265783b64/kent-tokyo/acorde"
---

# acorde

[English](https://github.com/kent-tokyo/acorde/blob/HEAD/README.md) · [日本語](https://github.com/kent-tokyo/acorde/blob/HEAD/README_ja.md) · [简体中文](https://github.com/kent-tokyo/acorde/blob/HEAD/README_zh.md)

Platform-neutral Rust and WebAssembly score infrastructure.

For upgrades, check the [migration notes](https://github.com/kent-tokyo/acorde/blob/HEAD/docs/migrations.md) for Rust source and saved
arrangement replay changes. Earlier `SvgRenderOptions` compatibility history remains there.

acorde provides a serializable score model, undoable edits, bounded notation I/O, logical layout,
deterministic SVG, playback-event projection, analysis primitives, and WASM bindings. Library
crates are synchronous, UI-free, and do not read or write files.

The workspace minimum supported Rust version (MSRV) is **Rust 1.89**.

```text
input bytes/text → acorde-io → Score → acorde-layout → LayoutResult
                                      └──────────────→ acorde-render-svg → SVG
                                                               └────────→ acorde-pdf → PDF
```
