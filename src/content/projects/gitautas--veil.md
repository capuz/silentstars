---
repo: "gitautas/veil"
name: "veil"
description: "Self hosted cloud gaming infrastructure"
readmeQualityOk: true
url: "https://github.com/gitautas/veil"
language: "Rust"
languages: ["Rust"]
languagePcts: [69]
stars: 7
forks: 2
openIssues: 1
closedIssues: 10
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2022-02-09T21:35:12Z"
lastCommitAt: "2026-12-22T12:58:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 50
maintainers: ["gitautas"]
openGraphImageUrl: "https://opengraph.githubassets.com/b75f4f309dcdc650001b33838078088fae739c898dec3f51593a8be6d08dbc4b/gitautas/veil"
---

# Veil

Self-hosted, low-latency cloud gaming: run a Linux app or game on a server's GPU and play it in the browser.

## What's here
- Rust server: a Wayland compositor (with Xwayland), a Vulkan Video H.264/H.265 encoder (AV1 is experimental), Opus audio, and a QUIC/WebTransport server.
- Web client: a TypeScript SDK and demo that decode with WebCodecs and send keyboard, mouse, gamepad and HID input.

## Requirements
- Linux with a GPU that encodes through Vulkan Video, and a render node (`/dev/dri/renderD*`)
- Rust (the toolchain is pinned in `rust-toolchain.toml`)
- Vulkan SDK in `.vulkanSDK/`, `libxkbcommon`, and `Xwayland` for X11 apps
- Node.js 24+ for the web client
- Chrome, as the browser

## Run everything
```bash
./run.sh -- vkcube
./run.sh --release -- steam -gamepadui
```
This builds the server and the demo and starts both. Open `http://<host>:7800` in Chrome.

There is no authentication: anyone who can reach the QUIC port (UDP 7801) can watch and control the session.
