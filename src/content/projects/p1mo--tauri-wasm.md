---
repo: "p1mo/tauri-wasm"
name: "tauri-wasm"
description: "wasm bindings for Tauri v2 API & Plugins"
readmeQualityOk: true
url: "https://github.com/p1mo/tauri-wasm"
homepage: "https://p1mo.github.io/tauri-wasm/"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [77, 23]
topics: ["rust", "tauri", "wasm", "wasm-bindgen", "webassembly", "tauri-api"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-01-20T07:30:44Z"
lastCommitAt: "2026-12-27T10:35:48Z"
lastReleaseAt: "2026-03-27T20:06:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 37
maintainers: ["p1mo"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a0ab3e71e17704c4170e3e78878ff2ceb737d68cedaa3c5889d63efaf68ac92/p1mo/tauri-wasm"
discussionCount: 1
---

No JavaScript. No <code>withGlobalTauri</code>. IPC goes through <code>__TAURI_INTERNALS__</code>.

## Install

No default features. Turn on what you call. `all` is the core API. `plugin-all` is every plugin.

```toml
[dependencies]
tauri-wasm-rs = { git = "https://github.com/p1mo/tauri-wasm", features = ["app", "window", "fs"] }
wasm-bindgen-futures = "0.4"
```

Published form, once 0.2 is on crates.io: `tauri-wasm-rs = { version = "0.2", features = ["app"] }`.

## Use

```rust
use tauri_wasm_rs::api::app::{get_name, get_version};
use tauri_wasm_rs::js::console;
use wasm_bindgen_futures::spawn_local;

fn main() {
    spawn_local(async move {
        let name = get_name().await.unwrap();
        let version = get_version().await.unwrap(); // semver::Version
        console::log(&format!("{name} {version}"));
    });
}
```

`listen` returns an `Unlisten` guard. Drop it to unsubscribe.
