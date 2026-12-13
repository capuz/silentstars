---
repo: "ankit-chaubey/ferogram"
name: "ferogram"
description: "A Native, Elegant & Asynchronous MTProto Framework for Building Telegram Clients and Bots in Rust."
readmeQualityOk: true
url: "https://github.com/ankit-chaubey/ferogram"
homepage: "https://ferogram.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["mtproto", "rust", "telegam-bot", "telegram", "telegam-api", "ferogram"]
stars: 40
forks: 19
openIssues: 3
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-11T04:16:23Z"
lastCommitAt: "2026-12-13T17:04:39Z"
lastReleaseAt: "2026-05-05T19:48:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 48
maintainers: ["ankit-chaubey", "Muhammad-Jafar", "VasuChaubey"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1207540896/e5c96d1f-4080-4a8a-b643-31f24afa621e"
---

# Ferogram

A Native, Elegant MTProto Framework for Rust

Built by **[Ankit Chaubey](https://github.com/ankit-chaubey)**

## Overview
**Modern APIs.** **Native MTProto.** Ferogram helps you build **fast**, **powerful** Telegram applications for both bots and user accounts without compromising on flexibility.

From messaging and media to transfers, calls, MTProxy, and much more, Ferogram brings everything together in one elegant framework.

---

## Getting started
All it takes is a single line in your `Cargo.toml`.
```toml
[dependencies]
ferogram = "0.6"
```

Development on GitHub moves faster than crates.io. If you need something from `main`, you can point directly to a specific commit:

```toml
ferogram = { git = "https://github.com/ankit-chaubey/ferogram", rev = "COMMIT_SHA" }
```

Otherwise, stable from crates.io is the safe default.

---

### Quick start

```rust
use ferogram::Client;

const API_ID: i32 = 0;
const API_HASH: &str = "";

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let (client, _) = Client::quick_connect("my.session", API_ID, API_HASH).await?;

    client.send_message("me", "Hello from ferogram!").await?;
    Ok(())
}
```

---
