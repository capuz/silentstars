---
repo: "tyrchen/chime"
name: "chime"
description: "100% offline Apple Silicon neural Chinese Pinyin IME (64 MB 4-bit Qwen3-6L base + Rank-8 Multi-LoRA .imepack cartridges)"
originalDescription: "100% offline Apple Silicon neural Chinese Pinyin IME (64 MB 4-bit Qwen3-6L base + Rank-8 Multi-LoRA .imepack cartridges)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tyrchen/chime"
homepage: "https://tyrchen.github.io/chime/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [49, 33]
stars: 180
forks: 30
openIssues: 7
closedIssues: 34
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-25T15:34:06Z"
lastCommitAt: "2026-12-19T16:47:14Z"
lastReleaseAt: "2026-11-26T06:49:45Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 35
maintainers: ["tyrchen", "jakiejj", "Maples7"]
openGraphImageUrl: "https://opengraph.githubassets.com/0313acd2008d824b557aab0b610c88496241b95afedabbb5d5f36df893dbe2fb/tyrchen/chime"
---

# Chime 拼音

**Chime** is a **100% local, offline, zero-telemetry** Chinese neural Pinyin and offline bilingual voice input method built for **macOS 14+ (Apple Silicon)**. It is written in **Rust**, with a **fully MLX-free native Metal 3.1 inference engine (0 C++ dependencies)**, and native **Swift 6** `InputMethodKit`.

In **`v0.42.0`** (**deep IMK compatibility hardening for sandboxed apps such as Apple Notes and DOIT, plus protection against high-frequency personal names, custom dictionaries, and abbreviated-pinyin flicker, 0% GPU sleep during long-speech silence, Bluetooth headset self-recovery, a 48 pt large-screen candidate font, Control-key Chinese/English switching, and an auto-expanding 5×5 panel on paging**, layered on the `v0.41.1` three-stage orthogonal voice pipeline and the `v0.41.0` on-device nightly self-evolution flywheel):
- **Comprehensive hardening of frequent-use experience and hardware/host compatibility (`v0.42.0`, 10 high-priority community feedback items resolved at once):**
  - **Apple Notes / DOIT host IMK compatibility hardening and zero-privacy diagnostic feedback (`#105`):** strictly clamps `attributedSubstring` to the documented real boundaries,…
