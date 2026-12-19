---
repo: "bulletxyz/bullet-rust-sdk"
name: "bullet-rust-sdk"
description: "Rust SDK for interacting with the Bullet trading API."
readmeQualityOk: true
url: "https://github.com/bulletxyz/bullet-rust-sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 6
forks: 0
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-02-23T14:11:20Z"
lastCommitAt: "2026-12-19T16:44:50Z"
lastReleaseAt: "2026-05-14T16:01:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 45
maintainers: ["renovate[bot]", "bullet-release[bot]", "0xtristan"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e49c0dba55ba38ef5dfd483833db7f4938f9caaafb6b48ec89ac29e18b26a30/bulletxyz/bullet-rust-sdk"
---

# Bullet Rust SDK

Rust client for the Bullet trading API, with [JavaScript/TypeScript bindings](https://github.com/bulletxyz/bullet-rust-sdk/blob/HEAD/wasm/README.md).

## Rust quickstart

```toml
[dependencies]
bullet-rust-sdk = "*"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
```

```rust
use bullet_rust_sdk::Client;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::mainnet().await?;
    let info = client.exchange_info().await?.into_inner();
    println!("Symbols: {}", info.symbols.len());
    Ok(())
}
```

For signing, order submission and streaming, see the [Rust API](https://docs.rs/bullet-rust-sdk)
and [runnable examples](https://github.com/bulletxyz/bullet-rust-sdk/blob/HEAD/rust/examples/).

## JavaScript/TypeScript

```sh
npm install @bulletxyz/sdk-wasm
```

See the [npm usage guide](https://github.com/bulletxyz/bullet-rust-sdk/blob/HEAD/wasm/README.md) and [platform examples](https://github.com/bulletxyz/bullet-rust-sdk/blob/HEAD/examples/README.md).
