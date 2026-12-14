---
repo: "cyberwitchery/netbox.rs"
name: "netbox.rs"
description: "a rust client for netbox, co-evolved with ai"
readmeQualityOk: true
url: "https://github.com/cyberwitchery/netbox.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 8
forks: 2
openIssues: 0
closedIssues: 45
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-13T08:40:31Z"
lastCommitAt: "2026-12-14T09:54:19Z"
lastReleaseAt: "2026-08-13T21:39:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 73
maintainers: ["hellerve", "dependabot[bot]", "cyberwitchery-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d0244fada9f4210e0ae456c9a110b14d73b4210729f50d940ce6d285e6e5bfa/cyberwitchery/netbox.rs"
---

# netbox.rs

rust client for the netbox 4.x rest api. it was co-evolved using ai. pre-release, but stable and improving.

## features

- ergonomic, typed api
- automatic pagination
- query builder for filters
- token auth
- configurable timeouts, retries, ssl
- graphql (read-only) helper
- configurable http hooks and reqwest client customization
- documented examples
- unit tests and smoke tests

## install

add to `Cargo.toml`:

```toml
[dependencies]
netbox = "0.6.0"
tokio = { version = "1.0", features = ["full"] }
```

## version compatibility

current releases are pre-1.0.0 and do not track netbox versions.
this client targets netbox 4.x; CI is pinned to NetBox v4.7.7.
patch releases include fixes and client improvements.

see [`docs/compat.md`](https://github.com/cyberwitchery/netbox.rs/blob/HEAD/docs/compat.md) for the full compatibility matrix.
