---
repo: "marcbrooker/lease-client"
name: "lease-client"
description: "Verified lease/lock client for DynamoDB and DSQL, in Rust"
readmeQualityOk: true
url: "https://github.com/marcbrooker/lease-client"
language: "Rust"
languages: ["Rust", "Lean"]
languagePcts: [56, 31]
stars: 26
forks: 1
openIssues: 3
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-27T15:41:15Z"
lastCommitAt: "2026-12-05T19:09:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 32
maintainers: ["marcbrooker"]
openGraphImageUrl: "https://opengraph.githubassets.com/5385d47deec7b5cbfa7c9d2d0d935967489dafcf6505077ee4e5f8b1d4d1e0ed/marcbrooker/lease-client"
---

# distributed-lock-client

A lease-based distributed lock client in Rust for Amazon DynamoDB and Aurora
DSQL, in the style of
[amazon-dynamodb-lock-client](https://github.com/awslabs/amazon-dynamodb-lock-client),
built around a formal verification story.

```rust
let store = Arc::new(DynamoStore::from_env("locks").await);
let client = LockClient::new(store.clone(), Config::default())?;
if let Some(lease) = client.acquire("job-42", Duration::from_secs(30)).await? {
    // Clock-free exclusion for data in the same store: a fenced write.
    // `guard()` is `None` once the session has ended.
    if let Some(guard) = lease.guard() {
        match store.fenced(&guard, writes).await {
            FencedOutcome::Applied => { /* done */ }
            FencedOutcome::Rejected => { /* lost the lock: stop */ }
            _ => { /* Retry, Unknown, Fatal: see "Relying on the lock" */ }
        }
    }
    // Timing-based exclusion: check before acting, act within max_pause.
    if lease.is_valid() { /* ... */ }
    lease.release().await?;
}
```
