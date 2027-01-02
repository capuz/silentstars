---
repo: "ZhongRuoyu/ocppsim"
name: "ocppsim"
description: "An OCPP-J charge point simulator with a Rust API and an interactive terminal."
readmeQualityOk: true
url: "https://github.com/ZhongRuoyu/ocppsim"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ocpp", "ocpp-j", "ocpp-j-simulator", "ocpp-simulator", "ev-charging", "ocpp-charge-point"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-05-17T16:08:29Z"
lastCommitAt: "2027-01-02T10:39:45Z"
lastReleaseAt: "2026-11-15T17:17:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 54
maintainers: ["ZhongRuoyu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a252b9aa0563ec841317372a4286d97564b70156bef9cab418ebbbfb337a227/ZhongRuoyu/ocppsim"
fundingLinks: ["GITHUB:https://github.com/ZhongRuoyu"]
---

# ocppsim

`ocppsim` is an OCPP-J charge point simulator written in Rust.
Use the [terminal simulator](#terminal-simulator) to drive a charge point
interactively, or embed the [Rust library](#rust-library) in an application
to control several independent charge points.
Each instance manages its own WebSocket connection, connectors, transactions,
meter readings, and OCPP configuration.

## Terminal simulator

### Installation

- Cargo

  ```sh
  cargo install ocppsim
  ```

- Homebrew

  ```sh
  brew install zhongruoyu/tap/ocppsim
  ```

- Prebuilt binaries

  Download prebuilt binaries for Linux, macOS, and Windows from `ocppsim`'s
  [latest release](https://github.com/ZhongRuoyu/ocppsim/releases/latest) on
  GitHub.

- Docker

  Docker images for `ocppsim` are also available on Docker Hub as
  [`zhongruoyu/ocppsim`](https://hub.docker.com/r/zhongruoyu/ocppsim),
  and on GitHub Container Registry as
  [`ghcr.io/zhongruoyu/ocppsim`](https://ghcr.io/zhongruoyu/ocppsim).
  Use the `latest` tag or a specific version tag like `v0.1.0` to track stable
  releases, and `main` to track the latest commit on the main branch.
