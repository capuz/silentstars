---
repo: "Muhammad-Owais-Warsi/arc"
name: "arc"
description: "The API client your agent can drive."
readmeQualityOk: true
url: "https://github.com/Muhammad-Owais-Warsi/arc"
homepage: "https://muhammad-owais-warsi.github.io/arc/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 33
forks: 2
openIssues: 7
closedIssues: 96
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-07-04T19:48:11Z"
lastCommitAt: "2026-12-27T18:27:42Z"
lastReleaseAt: "2026-12-24T15:06:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 48
maintainers: ["Muhammad-Owais-Warsi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1289471837/077975d1-87db-4782-8bad-dcb206624b10"
---

# Arc

Welcome to Arc, a fast desktop API client that your coding agent can drive.

---

### Installation

[Download Arc](https://muhammad-owais-warsi.github.io/arc/#download) for Windows or macOS. On Linux, run:

```bash
curl -fsSL https://muhammad-owais-warsi.github.io/arc/install.sh | sh
```

Arc updates itself after that.

### Benchmarks

Arc 0.1.1 against other API clients on the same Windows machine:

| | Arc | Others |
|---|---|---|
| Ready after launch | 0.45 s | 1.48 s to 4.36 s |
| Memory after launch | 40 MB | 272 MB to 668 MB |
| Install size | 62 MB | 66 MB to 1.81 GB |
| Peak memory with a 50 MB response | 199 MB | 347 MB to 3.39 GB |

[See every number](https://muhammad-owais-warsi.github.io/arc/benchmark), or [run it yourself](https://github.com/Muhammad-Owais-Warsi/arc/blob/HEAD/bench/README.md).

### Building Arc

With [Rust](https://rustup.rs) installed:

```bash
git clone https://github.com/Muhammad-Owais-Warsi/arc
cd arc
cargo run --release
```

On Linux, install the system libraries listed in the [build workflow](https://github.com/Muhammad-Owais-Warsi/arc/blob/HEAD/.github/workflows/builds.yml) first.
