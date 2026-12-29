---
repo: "nuskey8/ZenzInfer"
name: "ZenzInfer"
description: "A fast inference engine specialized for zenz-v3.2/3.5 (a neural language model for Japanese IMEs)"
readmeQualityOk: true
url: "https://github.com/nuskey8/ZenzInfer"
language: "Zig"
languages: ["Zig"]
languagePcts: [65]
topics: ["ime", "inference-engine", "japanese-ime", "zenz"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-29T08:04:31Z"
lastCommitAt: "2026-12-29T14:38:16Z"
lastReleaseAt: "2026-12-29T08:27:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 30
maintainers: ["nuskey8"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa2a5e87cdf7d53460dc3980538ecda9467e89876f472d72ef4fc41b7990fb1f/nuskey8/ZenzInfer"
---

# ZenzInfer

A fast inference engine specialized for zenz-v3.2/3.5 (a neural language model for Japanese IMEs)

## 概要

ZenzInferは日本語IME向けモデル、zenzに特化した推論エンジンです。zenz-v3.2/3.5系のモデルと日本語IME向けのユースケースに最適化されており、llama.cppに比べて1.8〜6.6倍ほど高速に動作します。また、メモリ消費も少なくなるように設計されています。

推論エンジン本体はゼロ依存のZigで実装されているほか、C APIやSwift/C#/Rust向けのバインディングを提供しています。

## 対応モデル

ZenzInferはzenzの以下のGGUFモデルに対応しています。

- [Miwa-Keita/zenz-v3.5-xsmall-gguf](https://huggingface.co/Miwa-Keita/zenz-v3.5-xsmall-gguf) (`Q8_0`)
- [Miwa-Keita/zenz-v3.2-small-gguf](https://huggingface.co/Miwa-Keita/zenz-v3.2-small-gguf) (`Q5_K_M`)
- [Miwa-Keita/zenz-v3.2-xsmall-gguf](https://huggingface.co/Miwa-Keita/zenz-v3.2-xsmall-gguf) (`Q5_K_M`)
- [Miwa-Keita/zenz-v3.1-small-gguf](https://huggingface.co/Miwa-Keita/zenz-v3.1-small-gguf) (`Q5_K_M`)
- [Miwa-Keita/zenz-v3.1-xsmall-gguf](https://huggingface.co/Miwa-Keita/zenz-v3.1-xsmall-gguf) (`Q5_K_M`)

## Zig

### インストール

```sh
zig fetch --save git+https://github.com/nuskey8/ZenzInfer.git
```

`build.zig`に以下を追加します。

```zig
const zenzinfer = b.dependency("zenzinfer", .{
    .target = target,
    .optimize = optimize,
});

exe.root_module.addImport("zenzinfer", zenzinfer.module("zenzinfer"));
```
