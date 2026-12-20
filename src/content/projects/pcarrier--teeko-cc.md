---
repo: "pcarrier/teeko.cc"
name: "teeko.cc"
description: "Play teeko online"
readmeQualityOk: true
url: "https://github.com/pcarrier/teeko.cc"
homepage: "https://teeko.cc"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [55]
stars: 8
forks: 3
openIssues: 4
closedIssues: 8
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2021-11-24T06:59:54Z"
lastCommitAt: "2026-12-20T14:54:01Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 66
undervaluedScore: 57
maintainers: ["pcarrierch", "pcarrier"]
openGraphImageUrl: "https://opengraph.githubassets.com/944667ebd259797aad507c6aebb8287de0b8d29efe3e1e5a0b98c7b98db0be69/pcarrier/teeko.cc"
---

# teeko.cc: game of Teeko by John Scarne

This is an edition of Teeko published at [teeko.cc](https://teeko.cc).

Contributions more than welcome.

## Run locally

From the repository root, run:

```sh
nix develop --command process-compose up
```

Process Compose builds the Flower CLI, starts Flower, builds and deploys the game module, builds the browser app with Bun and Vite, and starts the gateway. Open [http://localhost:4280](http://localhost:4280), which is also the origin passkeys use locally (set `PUBLIC_ORIGIN` when deploying the module to use another). The first run takes a few minutes. For hot reload, run `bun run dev` in `ui` while the stack runs: Vite proxies `/api` to the gateway.

If another local Flower instance is running, set `FLOWER_HTTP_PORT`, `FLOWER_RAFT_PORT`, `FLOWER_DATA_DIR` and `PORT` to separate values. Set `FLOWER_CLI` to an existing `cargo-flower` built from the same Flower revision to skip building it.

`cargo test -p teeko-app` checks the rules.

## Browser tests

Run these commands from the repository root in `nix develop`.
