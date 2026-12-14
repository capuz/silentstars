---
repo: "oras-project/rust-oci-client"
name: "rust-oci-client"
description: "A Rust crate to interact with OCI registries"
readmeQualityOk: true
url: "https://github.com/oras-project/rust-oci-client"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["container-image-registry", "containers", "oci", "oci-artifacts", "oci-image", "cncf", "kubernetes"]
stars: 193
forks: 95
openIssues: 30
closedIssues: 43
watchers: 8
contributors: 88
recentReleases: 0
createdAt: "2021-10-20T16:22:40Z"
lastCommitAt: "2026-12-14T09:53:39Z"
lastReleaseAt: "2024-10-07T15:02:51Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 89
undervaluedScore: 42
maintainers: ["flavio", "dependabot[bot]", "sjalloq"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b556e91fdfe3477ac8c596fc948d225c8b79e6aa07694943bb260e7c2e03854/oras-project/rust-oci-client"
---

# Rust OCI Client

Formerly known as `oci-distribution`

This Rust library implements the
[OCI Distribution specification](https://github.com/opencontainers/distribution-spec/blob/master/spec.md),
which is the protocol that Docker Hub and other container registries use.

## TLS backends

This crate has three Cargo features for TLS. If you use the default HTTP
transport, you must enable exactly one of them.

- `rustls-tls` (default): Uses the `rustls` library with its built-in `aws-lc-rs` crypto provider.
- `rustls-tls-no-provider`: Uses `rustls`, but leaves the crypto provider to you. Before you build a `Client`, install one, for example with `rustls::crypto::ring::default_provider().install_default()`. Choose this feature when your application already picks a crypto provider and you want to avoid `aws-lc-rs`.
- `native-tls`: Uses the TLS library of your operating system instead of `rustls`.

You do not have to enable a TLS feature in two cases:

- You give the client your own HTTP transport. The transport supplies TLS.
- You build for `wasm32-unknown-unknown`. The browser supplies TLS. The features have no effect.

The next section explains how to use a custom transport.
