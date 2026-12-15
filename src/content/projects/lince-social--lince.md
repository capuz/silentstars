---
repo: "lince-social/lince"
name: "lince"
description: "Tool for registry, interconnection and automation of Needs and Contributions with open scope"
readmeQualityOk: true
url: "https://github.com/lince-social/lince"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 12
forks: 1
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2023-10-19T21:50:37Z"
lastCommitAt: "2026-12-15T14:06:38Z"
lastReleaseAt: "2026-04-03T20:54:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 72
maintainers: ["eduardodemeloxavier"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c85e2271ebff7467719f9535124ee5668af2b634dcf28be526e6f9fbe1876e0/lince-social/lince"
discussionCount: 1
---

# Lince

Tool for registry, interconnection and automation of Needs and Contributions with open scope.

The documentation for the Lince tool is inside the app.

# Usage

> Hic sunt dracones.

You can download the latest release binary from the builds, or if you want to compile yourself:

```bash
nix develop .#interface -c cargo run
```

`lince` opens Lince's interface in a window; `lince --park` runs the same interface as the desktop session (see [Park](https://github.com/lince-social/lince/blob/HEAD/institute/packaging/linux/park.md)). The interface links Wayland and Vulkan system libraries, which the `interface` development shell provides. `cargo run -p lince --no-default-features -- --server` builds and runs the headless server without it.

For offline communication, see [local DNS and DHCP](https://github.com/lince-social/lince/blob/HEAD/institute/packaging/lan/README.md) and [short radio messages between Cells](https://github.com/lince-social/lince/blob/HEAD/crates/radio/README.md).
