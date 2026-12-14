---
repo: "worldcoin/telemetry-batteries"
name: "telemetry-batteries"
description: "Batteries included library to configure tracing, logs and metrics"
readmeQualityOk: true
url: "https://github.com/worldcoin/telemetry-batteries"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["managed-by-terraform", "team-crypto"]
stars: 15
forks: 6
openIssues: 0
closedIssues: 0
watchers: 19
contributors: 19
recentReleases: 1
createdAt: "2023-11-16T18:11:20Z"
lastCommitAt: "2026-12-14T09:49:28Z"
lastReleaseAt: "2026-12-14T09:53:37Z"
status: "thriving"
tags: ["community_watch"]
healthScore: 79
undervaluedScore: 57
maintainers: ["Dzejkop", "github-actions[bot]", "wld-sec-dev[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/201e58ae5171a9dcd13ee490bea49c57d36253b4c5d68e160bff13f4386fab24/worldcoin/telemetry-batteries"
---

# telemetry-batteries

Batteries-included telemetry for Rust applications. Configure tracing, metrics, and error reporting with a single function call.

## Quick Start

```rust,no_run
#[tokio::main]
async fn main() -> eyre::Result<()> {
    // Initialize from environment variables
    let _guard = telemetry_batteries::init();

    tracing::info!("Hello, telemetry!");

    Ok(())
}
```

`init()` panics when telemetry cannot be set up, for example on an invalid
setting. `try_init()` returns the error instead, and leaves the process as it
was, so another configuration can be tried.

Initialize telemetry before, or instead of, any other `log` logger. With one
already installed, initialization fails after the tracing subscriber is in
place, and cannot be tried again.

The guard must be kept alive for the duration of your application. When dropped, it gracefully shuts down the telemetry providers.
