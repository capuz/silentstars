---
repo: "JosephLenton/axum-test"
name: "axum-test"
description: "Easy E2E testing for Axum"
readmeQualityOk: true
url: "https://github.com/JosephLenton/axum-test"
homepage: "https://docs.rs/axum-test"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 272
forks: 33
openIssues: 5
closedIssues: 38
watchers: 2
contributors: 21
recentReleases: 0
createdAt: "2023-01-12T17:17:42Z"
lastCommitAt: "2026-12-22T20:12:04Z"
lastReleaseAt: "2026-03-05T09:12:42Z"
status: "thriving"
tags: []
healthScore: 72
undervaluedScore: 23
maintainers: ["JosephLenton", "robjtede", "Unverified"]
openGraphImageUrl: "https://opengraph.githubassets.com/71f3ee7748f3c94fe0f3268b00f8f3f617c6e785fd7958a1cb5a8cb60e838686/JosephLenton/axum-test"
discussionCount: 0
---

Axum Test

    Easy E2E testing for Axum<br/>
    (and Actix Web),<br/>
    REST, WebSockets, snapshots, and more

This runs your application locally, allowing you to query against it with requests.
Decode the responses, and assert what is returned.

```rust
use axum::Router;
use axum::routing::get;

use axum_test::TestServer;

#[tokio::test]
async fn it_should_ping_pong() {
    // Build an application with a route.
    let app = Router::new()
        .route(&"/ping", get(|| async { "pong!" }));

    // Run the application for testing.
    let server = TestServer::new(app);

    // Get the request.
    let response = server
        .get("/ping")
        .await;

    // Assert!
    response
        .assert_status_ok()
        .assert_text("pong!");
}
```

A `TestServer` enables you to run an Axum service with a mocked network,
or on a random port with real network requests.
In both cases allowing you to run multiple servers, across multiple tests, all in parallel.
