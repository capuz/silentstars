---
repo: "mrubyedge/mrubyedge"
name: "mrubyedge"
description: "A Wasm-focused mruby VM implementation, built upon pure Rust"
readmeQualityOk: true
url: "https://github.com/mrubyedge/mrubyedge"
homepage: "https://mrubyedge.github.io/"
language: "Rust"
languages: ["Rust", "Ruby"]
languagePcts: [66, 28]
topics: ["mruby", "wasm", "webassembly", "rust"]
stars: 61
forks: 6
openIssues: 1
closedIssues: 1
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2023-12-06T13:04:33Z"
lastCommitAt: "2026-12-23T10:43:36Z"
lastReleaseAt: "2025-12-29T06:46:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 49
maintainers: ["udzura", "Dahrkael", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b833ff18d45c1117fe41fffc121673afc177d5e201cc959e12cfead136403776/mrubyedge/mrubyedge"
---

# mruby/edge

mruby/edge is a Rust implementation of the mruby virtual machine designed for
WebAssembly. You can run Ruby locally with `mrbedge`, export Ruby methods as
WebAssembly functions, or embed the VM in a Rust application.

[Try the playground](https://mrubyedge.github.io/playground/) ·
[CLI guide](https://github.com/mrubyedge/mrubyedge/blob/HEAD/mrubyedge-cli/README.md) ·
[Embedding guide](https://github.com/mrubyedge/mrubyedge/blob/HEAD/mrubyedge/README.md) ·
[Compatibility report](https://mrubyedge.github.io/mruby-spec/)

## Run Ruby locally

Install Rust with Cargo (edition 2024 support), a C compiler, and libclang.
The CLI builds the Ruby compiler from source. You don't need a separate
Ruby or mruby installation.

```sh
cargo install mrubyedge-cli --locked
mrbedge -e 'puts "Hello from mruby/edge!"'
mrbedge repl
```

Type `exit` or press Ctrl+D to leave the REPL. The CLI compiles Ruby source
to mruby bytecode and runs it on the Rust VM. You can run a file directly
or save the bytecode and run it later.

```sh
echo 'puts 6 * 7' > answer.rb
mrbedge answer.rb   # 42
mrbedge compile-mrb answer.rb
mrbedge answer.mrb  # 42
```
