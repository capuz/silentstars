---
repo: "shiguredo/http11-rs"
name: "http11-rs"
description: "HTTP/1.1 Library for Rust"
readmeQualityOk: true
url: "https://github.com/shiguredo/http11-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["http11", "rust", "sans-io", "no-std", "zero-dependency"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-16T02:35:26Z"
lastCommitAt: "2026-12-29T10:29:07Z"
lastReleaseAt: "2026-02-13T09:15:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 58
maintainers: ["voluntas", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/724498933880c6ec0ea246258120d6005d32eef812b76a853bde2c0fececc1d5/shiguredo/http11-rs"
---

# http11-rs

## About Shiguredo's open source software

We will not respond to PRs or issues that have not been discussed on Discord. Also, Discord is only available in Japanese.

Please read <https://github.com/shiguredo/oss> before use.

## 時雨堂のオープンソースソフトウェアについて

利用前に <https://github.com/shiguredo/oss> をお読みください。

## 概要

Rust で実装された依存 0 かつ Sans I/O な HTTP/1.1 スタイルのテキストプロトコルライブラリです。

## 特徴

- Sans I/O
- no_std 対応
- 依存ライブラリ 0
- unsafe 0
- 構築型によるコンパイル時検査
- 圧縮/展開トレイトの提供

## 使い方

### クライアント

```rust
use shiguredo_http11::{Method, Request, ResponseDecoder};

// リクエストを作成して送信バイト列に変換する
let request = Request::new(Method::GET, "/")?
    .header("Host", "example.com")?
    .header("Connection", "close")?;
let bytes = request.encode()?;

// 受信したレスポンスをデコードする
let mut decoder = ResponseDecoder::new();
decoder.feed(&response_bytes)?;
if let Some(response) = decoder.decode()? {
    println!("{}", response.status_code());
}
```
