---
repo: "longbridge/nsh-longbridge"
name: "nsh-longbridge"
description: "A component library for NSH (Native Shell) apps: one Rust implementation for TSX and Rust apps, with a neutral look customizable through design tokens."
readmeQualityOk: true
url: "https://github.com/longbridge/nsh-longbridge"
homepage: "https://longbridge.github.io/nsh-longbridge/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [74, 22]
topics: ["nsh", "nshm"]
stars: 17
forks: 6
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 15
recentReleases: 1
createdAt: "2026-11-26T11:15:50Z"
lastCommitAt: "2026-12-21T11:02:25Z"
lastReleaseAt: "2026-12-21T10:34:44Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["madcodelife", "obito-t", "Lemenxzy"]
openGraphImageUrl: "https://opengraph.githubassets.com/61693f3cf1fc2a0f55e2965922b1c9bcd90f924b59428fdf5e8fcedd449f348b/longbridge/nsh-longbridge"
---

# nsh-longbridge

A component library for [NSH](https://github.com/longbridge/nsh) apps: a neutral look on `nsh/base`'s behavior, one
Rust implementation for TSX and Rust apps, customizable through design tokens.

See every component, and make a theme, in the [gallery](https://longbridge.github.io/nsh-longbridge/).

## Install

```sh
nsh add nsh-longbridge
```

```tsx
import { Button } from "nsh-longbridge";

<Button variant="outline">Save</Button>;
```

`nsh add` takes the newest release from [crates.io](https://crates.io/crates/nsh-longbridge), lists it in `nsh.json`
`"dependencies"` with that version as its requirement (`"nsh-longbridge": "^0.1.0"`) and pins it, with its checksum,
in `nsh.lock`; `nsh update` moves it to the newest release the requirement accepts. In a Rust app (`nsh.json`
`"rust"`), it also adds the crate to the app's `Cargo.toml` (`nsh-longbridge = "0.1.0"`); a Rust crate on its own
depends on it as any crate (`nsh-longbridge = "0.1"`), and either `use nsh_longbridge::*`.
