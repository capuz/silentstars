---
repo: "open-chat-labs/open-chat"
name: "open-chat"
description: "This is the main repository for the OpenChat application which runs on the Internet Computer"
readmeQualityOk: true
url: "https://github.com/open-chat-labs/open-chat"
homepage: "https://oc.app"
language: "TypeScript"
languages: ["TypeScript", "Svelte", "Rust"]
languagePcts: [37, 31, 28]
topics: ["chat-application", "internet-computer"]
stars: 208
forks: 74
openIssues: 402
closedIssues: 1034
watchers: 4
contributors: 31
recentReleases: 0
createdAt: "2020-12-18T14:10:36Z"
lastCommitAt: "2026-12-26T11:59:56Z"
lastReleaseAt: "2026-03-24T20:41:25Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 94
undervaluedScore: 43
maintainers: ["julianjelfs", "hpeebles", "ivan-jukic"]
openGraphImageUrl: "https://opengraph.githubassets.com/69b0eb38ba1cf400508bb7657e9e637bc74d610cc8fdfc1fc3e111484d0fad92/open-chat-labs/open-chat"
---

# OpenChat

https://oc.app

OpenChat is a fully featured chat application running end-to-end on the Internet Computer blockchain.

## Prerequisites

#### DFX 0.31.0-beta.1

To install, run `DFX_VERSION=0.31.0-beta.1 sh -ci "$(curl -fsSL https://sdk.dfinity.org/install.sh)"`

#### Rust

To install, run `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`

#### NPM

Download from https://nodejs.org/en/download

## Testing locally

Start DFX using `dfx start --clean`

To install all the necessary canisters (OpenChat and NNS) run `./scripts/deploy-local.sh`

To run the website run `npm --prefix frontend run dev`. This process doesn't exit but watches changes to the website and rebuilds it using `vite` for fast development iteration.

Open the website at `http://localhost:5001/`.

To upgrade a canister run `./scripts/upgrade-canister-local.sh <DFX_IDENTITY_NAME> <CANISTER_NAME> <VERSION>` (eg. `./scripts/upgrade-canister-local.sh default group 1.0.0`)

To start again with a fresh install, stop DFX, then run `rm -rf .dfx`, then start from the top of these instructions again.
