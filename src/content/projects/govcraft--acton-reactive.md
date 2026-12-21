---
repo: "Govcraft/acton-reactive"
name: "acton-reactive"
description: "The Acton Reactive Application Framework provides an efficient way to build fast, reactive Rust applications. Designed around an actor-based model, it simplifies concurrency and allows developers to focus on writing scalable, maintainable code. Acton gets its name from the fact that it \"acts on\" messages you define."
readmeQualityOk: true
url: "https://github.com/Govcraft/acton-reactive"
homepage: "https://govcraft.github.io/acton-reactive/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["actor-framework", "actor-model", "concurrency", "event-driven", "framework", "reactive-programming", "rust", "rust-lang", "systems-programming", "type-safety"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 18
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2024-04-07T19:05:38Z"
lastCommitAt: "2026-12-21T10:59:12Z"
lastReleaseAt: "2026-09-30T01:42:52Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 97
undervaluedScore: 77
maintainers: ["rrrodzilla"]
openGraphImageUrl: "https://opengraph.githubassets.com/b780dffc71e0cbf401ba2ef17addcf39fbf8e338c897e3a378e74a4146d71655/Govcraft/acton-reactive"
fundingLinks: ["GITHUB:https://github.com/Govcraft"]
---

# Acton Reactive

Acton runs actors and ordinary Rust futures on its own scheduler. Give an
actor a message handler and send work through a handle. Each actor owns
its state and can supervise other actors.

```rust
use acton_reactive::prelude::*;

#[acton_actor]
struct Counter { count: u32 }

#[acton_message]
struct Increment;

#[acton_main]
async fn main() {
    let mut app = ActonApp::launch_async().await;
    let mut counter = app.new_actor::<Counter>();
    counter.mutate_on_sync::<Increment>(|actor, _| {
        actor.model.count += 1;
        println!("Count: {}", actor.model.count);
    });
    let handle = counter.start().await;
    handle.send(Increment).await;
    app.shutdown_all().await.unwrap();
}
```

## Try Acton 11

Run `cargo add acton-reactive@11` in your project. For actor tests, add
`cargo add --dev acton_test@11`.

Run these examples from the Acton workspace root.
The first supervises a sensor, schedules a reading and asks for the peak.
The second runs two actors and a client twice with the same fixed storage.
