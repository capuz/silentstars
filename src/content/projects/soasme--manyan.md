---
repo: "soasme/manyan"
name: "manyan"
description: "An open foundation for TLA+ and formal verification"
readmeQualityOk: true
url: "https://github.com/soasme/manyan"
homepage: "https://manyan.julin.ai"
language: "TLA"
languages: ["TLA", "Lean"]
languagePcts: [54, 28]
topics: ["apalache", "formal-verification", "model-checker", "tla", "tlaplus"]
stars: 34
forks: 7
openIssues: 143
closedIssues: 602
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-05T09:55:12Z"
lastCommitAt: "2026-12-29T08:02:36Z"
lastReleaseAt: "2026-11-10T22:58:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 49
maintainers: ["soasme"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6c72a2c429ed937c1e7944a31059a30d384a8aae92116c10ee60d7f2ed72613/soasme/manyan"
---

# Manyan

A TLA⁺ toolchain with a fast model checker at its core, compatible with TLC
and Apalache.

- **Check specs** as TLC does, with TLC's output and exit statuses, without a
  JVM. With `-strict`, get TLA⁺'s answer where TLC's differs.
- **Run other checkers** with `manyan -backend`: TLC, Apalache and others,
  pinned per project.
- **Share modules** as packages with tlasm.
- **Prove** with `manyan-sem`, a semantics of TLA⁺ in Lean 4.
- **Embed** it from C, Python, Rust or JavaScript, or try it in the
  [playground](https://manyan.julin.ai/playground/).

The website is [manyan.julin.ai](https://manyan.julin.ai). Manyan is before
1.0, so its commands and APIs can change.

## Install

```sh
curl -fsSL https://manyan.julin.ai/install.sh | sh   # the binary, to ~/.local/bin
pip install manyan            # or: uv tool install manyan
npx @soasme/manyan-cli DieHard  # the binary, through npm (from 0.38.0)
npm install @soasme/manyan    # WebAssembly, for a web page or Node.js
cargo install manyan-cli      # the binary, through cargo (from 0.38.0)
cargo add manyan              # Rust, in process
```
