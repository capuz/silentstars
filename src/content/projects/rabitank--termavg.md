---
repo: "rabitank/TermAVG"
name: "TermAVG"
description: "A pixel-art visual novel (AVG) engine written in Rust, rendered in the terminal. The engine is driven by a script interpreter and supports dialogue, characters, audio, and the save/load flow."
originalDescription: "使用 Rust 编写、在终端渲染的像素风文字冒险（AVG）引擎。 引擎以脚本解释器驱动剧情，支持对话、角色、音频和存档流程。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rabitank/TermAVG"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["avg", "cli", "pixel", "rust", "tui", "tui-rs", "visual-novel-engine"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2025-06-01T07:18:22Z"
lastCommitAt: "2026-12-16T14:45:08Z"
lastReleaseAt: "2026-10-07T01:21:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 52
maintainers: ["rabitank"]
openGraphImageUrl: "https://opengraph.githubassets.com/27afc22dfeeeef15245afc6d273afe1294e42187e20dc7b9eb2465c5ac901dd9/rabitank/TermAVG"
---

# TermAVG (TMJ)

> [中文版说明](https://github.com/rabitank/TermAVG/blob/HEAD/doc/README_zh.md)

  A pixel-art visual novel (AVG) engine written in Rust, rendered in the terminal.<br />
  Driven by a script interpreter, supporting dialogue, characters, audio, and save/load.<br />

## Features

some features:
terminal mode: as Terminal Tui application/game natively;
window mode: as Window application,but only use utf-8 characters to render;
script driven: you can use native sample scripts to control behaviour. but also you can't control the flow because it is very sample;
configurable: a lot configrtion of resolution, font, resource, effects, attach layer... in 'setting.toml'
audio: it has audio playback and track.
save and load: it uses the script env to save and load, so don't need to design load and save.

## Quick Start

### Prerequisites

- Rust toolchain (stable, supporting `edition = "2024"`)
- any morden terminal

### Clone & Build

```bash
git clone https://github.com/rabitank/TermAVG.git
cd TermAVG
cargo build
```

### Run

Terminal TUI mode (redirect logs to avoid UI conflicts):

```bash
cargo run -p tmj_terminal 2> debug.txt
```
