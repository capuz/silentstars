---
repo: "coilyco/galaxy-gen"
name: "galaxy-gen"
description: "Procedural galaxy simulation - Rust compiled to WASM, rendered in the browser. Live at https://galaxy-gen.coilysiren.me"
readmeQualityOk: true
url: "https://github.com/coilyco/galaxy-gen"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [63, 32]
topics: ["rust-wasm", "procedural-galaxy-simulation", "rust", "webassembly"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 48
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2018-04-23T04:45:56Z"
lastCommitAt: "2026-12-20T14:54:10Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 58
maintainers: ["coilyco-ops[bot]", "coilysiren", "coilyco-ops"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ff6c47490ac54e4e9992de44f78e3c8b1b582c5c41d54eeab9c9250f31c6e66/coilyco/galaxy-gen"
---

# galaxy-gen

`{ rust → wasm → js }` living-galaxy simulation. Gravitational physics,
star birth and death, planetary nebulae, Type Ia and core-collapse supernovae,
neutron-star mergers, stellar-halo phase mixing,
black-hole evolution, conserved chemical enrichment, and a cycling cold/hot gas reservoir are computed in
Rust, compiled to WebAssembly via
[wasm-pack](https://github.com/rustwasm/wasm-pack), and rendered on a browser
canvas with React.

Heavy elements move with gas and stars through the full lifecycle. Supernovae
enrich later generations, while local composition controls the rendered dust
lanes and shock-swept [OIII] glow.

## Quick start

```bash
just install
just dev
just test
```

See the [justfile](https://github.com/coilyco/galaxy-gen/blob/HEAD/justfile) for the full command catalog and
[AGENTS.md](https://github.com/coilyco/galaxy-gen/blob/HEAD/AGENTS.md) for the conventions.
