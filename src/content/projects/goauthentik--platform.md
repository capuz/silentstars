---
repo: "goauthentik/platform"
name: "platform"
description: "authentik Platform authentication, Agent, CLI and other components."
readmeQualityOk: true
url: "https://github.com/goauthentik/platform"
homepage: "https://docs.goauthentik.io/endpoint-devices/authentik-agent/"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["auth", "nss", "pam-module", "sso", "wcp", "agent", "authentik", "linux", "macos", "mcp"]
stars: 13
forks: 17
openIssues: 10
closedIssues: 52
watchers: 2
contributors: 17
recentReleases: 0
createdAt: "2024-11-10T21:08:29Z"
lastCommitAt: "2026-12-27T15:40:44Z"
lastReleaseAt: "2026-06-08T18:13:17Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 84
maintainers: ["BeryJu", "dependabot[bot]", "authentik-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/12f6a3c1144aa20553182865e75939808878b73b623d81ca50ac588bf9d742b1/goauthentik/platform"
---

---

# authentik Platform

> **Caution**
>
> The authentik Platform is in a pre-alpha state and features/behaviors might change without notice. Use at your own risk.

## Verifying a release

Each [release](https://github.com/goauthentik/platform/releases) has a `SHA256SUMS` file with the SHA-256 checksum of every other file. Download it next to the files and run:

```sh
sha256sum --check --ignore-missing SHA256SUMS
```

On macOS, use `shasum -a 256 --check --ignore-missing SHA256SUMS`.

`SHA256SUMS.asc` is its signature, made with the same key that signs the [package repositories](https://pkg.goauthentik.io). To check it:

```sh
curl -fsSL https://pkg.goauthentik.io/keys/gpg-key.asc | gpg --import
gpg --verify SHA256SUMS.asc SHA256SUMS
```

Every file also has a build provenance attestation, which shows that it was built by this repository's release workflow. Verify a file with the [GitHub CLI](https://cli.github.com):

```sh
gh attestation verify authentik_chrome.zip --repo goauthentik/platform
```
