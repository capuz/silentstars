---
repo: "FabortLabs/incular"
name: "incular"
description: "Declarative, retained-mode UI framework for building reactive native desktop apps in Rust with WGPU on Windows, Linux, and macOS."
readmeQualityOk: true
url: "https://github.com/FabortLabs/incular"
homepage: "https://fabortlabs.github.io/incular/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["cross-platform", "desktop-apps", "gui", "reactive-ui", "rust", "rust-gui", "rust-gui-library", "ui-framework", "wgpu", "wgpu-rs"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-08-14T09:25:26Z"
lastCommitAt: "2026-12-29T13:50:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 43
maintainers: ["claude", "Ferrb9579"]
openGraphImageUrl: "https://opengraph.githubassets.com/729567dfb6771ad0ef28d64d1f00048002d614c3fa9768b2a90b32c319c941bd/FabortLabs/incular"
discussionCount: 0
---

# Incular

**Build native desktop apps in Rust with a declarative, retained UI framework.**

Incular combines composable widgets, reactive state, and a retained rendering pipeline. Describe your interface in Rust, connect it to application state, and let Incular update and render the parts that change. Its shared Winit host and WGPU renderer run on Windows, Linux, and macOS, with experimental browser, Android, and iOS hosts.

Ready-made components and icons are in [Incular UI](https://github.com/FabortLabs/incular-registry): [browse and try them](https://fabortlabs.github.io/incular-registry/) in the browser, then [copy the ones you want](#components-and-icons) into your app.

## Try it

You need Rust **1.99 or newer** (`rustup update stable`) and a desktop with a working GPU driver. Set up your platform first:

On Ubuntu or Debian:

```sh
sudo apt-get install -y build-essential pkg-config libfontconfig1-dev libx11-dev libxi-dev \
  libxrandr-dev libxcursor-dev libxinerama-dev libxkbcommon-dev libwayland-dev libudev-dev libdbus-1-dev
```
