---
repo: "kube-rs/gateway-api-rs"
name: "gateway-api-rs"
description: "Kubernetes Gateway API bindings for Rust"
readmeQualityOk: true
url: "https://github.com/kube-rs/gateway-api-rs"
homepage: "https://docs.rs/crate/gateway-api/latest"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["gateway-api", "kubernetes", "rust-lang", "kube-rs"]
stars: 54
forks: 28
openIssues: 2
closedIssues: 44
watchers: 5
contributors: 22
recentReleases: 2
createdAt: "2022-11-18T15:32:48Z"
lastCommitAt: "2026-12-03T02:58:05Z"
lastReleaseAt: "2026-11-12T02:32:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 59
maintainers: ["aharbis", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a8829a9f3486fdb761a78655fa6c4c56c7f4a456667f551aea0385c81659e83/kube-rs/gateway-api-rs"
discussionCount: 2
---

# Gateway API (Rust)

[Kubernetes] [Gateway API] support for [Rust].

> **Note**: Currently supports Gateway API version [v1.7.0][gwv]

[gwv]: https://github.com/kubernetes-sigs/gateway-api/releases/tag/v1.7.0
[Rust]: https://rust-lang.org
[Kubernetes]: https://kubernetes.io/
[Gateway API]: https://gateway-api.sigs.k8s.io/

## Usage

Requires a [kube-rs] [Client] to perform create, read, update and delete (CRUD)
operations on [Gateway API resources].

```rust
use gateway_api::httproutes::HttpRoute;
use kube::{Api, Client, ResourceExt, api::ListParams};

let client = Client::try_default().await?;
let routes: Api<HttpRoute> = Api::default_namespaced(client);
for route in routes.list(&ListParams::default()).await? {
    println!("{}", route.name_any());
}
```

[kube-rs]: https://github.com/kube-rs/kube
[Client]: https://docs.rs/kube/latest/kube/struct.Client.html
[Gateway API resources]: https://gateway-api.sigs.k8s.io/api-types/gateway/

### API versions

Every API version a CRD defines is available as a submodule of the resource
module. The module root re-exports the primary version (usually `v1`):
