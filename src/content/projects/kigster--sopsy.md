---
repo: "kigster/sopsy"
name: "sopsy"
description: "Smooth and easy way to protect your API keys and secrets in development, using the latest hardware chips such as Enclave on macOS, use biometrics to decrypt and launch your app, approve new members as they join. Easy, logical, removes nearly all attack vectors so you can store your keys in git."
readmeQualityOk: true
url: "https://github.com/kigster/sopsy"
homepage: "https://sopsy-cli.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["age", "cli", "developer-tools", "enclave", "encryption", "interactive", "non-interactive", "scriptable", "secrets", "sops"]
stars: 11
forks: 1
openIssues: 4
closedIssues: 19
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-27T05:34:57Z"
lastCommitAt: "2026-12-16T02:14:33Z"
lastReleaseAt: "2026-07-10T17:16:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 52
maintainers: ["kigster", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f5d076ebcdd95c0e5d1e995ee853a0932aade8e9536d93a0558819bcd87170e/kigster/sopsy"
---

# Sopsy

> The missing developer experience for [SOPS](https://github.com/getsops/sops).

`sopsy` is a small, fast, colorful Rust CLI that makes it delightful to keep encrypted secrets in Git. It bootstraps a repository in minutes, generates hardware-backed identities in the macOS **Secure Enclave** or on a **YubiKey** (macOS and Linux), manages the team's recipients, and ships a CI gate that fails the build the moment a plaintext secret sneaks in.

> **Note**
>
>
> **sopsy does not replace SOPS. It makes SOPS delightful.** SOPS remains the encryption engine; `age` remains the cryptography; your hardware (a Mac's Secure Enclave or a YubiKey) holds the private key. sopsy orchestrates and enhances them with safe defaults, great diagnostics, and a scriptable interface.

______________________________________________________________________
