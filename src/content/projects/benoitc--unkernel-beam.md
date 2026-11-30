---
repo: "benoitc/unkernel_beam"
name: "unkernel_beam"
description: "Boot unkernel, Linux compiled to WebAssembly, on erlang_wasm, with a terminal"
readmeQualityOk: true
url: "https://github.com/benoitc/unkernel_beam"
language: "Erlang"
languages: ["Erlang"]
languagePcts: [99]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-28T07:38:36Z"
lastCommitAt: "2026-11-30T19:27:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 29
maintainers: ["benoitc"]
openGraphImageUrl: "https://opengraph.githubassets.com/f78afb6874fc5428d66603ddc17d6790e8d45a6e59a4a4f6013111c88c19e640/benoitc/unkernel_beam"
---

# unkernel_beam

[unkernel](https://github.com/pithings/unkernel) is a real Linux kernel
compiled to one WebAssembly module, with aarch64 user programs emulated
inside it. Its own host is JavaScript. This project boots the same
`unkernel.wasm` on [erlang_wasm](https://github.com/benoitc/erlang_wasm), a
WebAssembly runtime written in Erlang, with a host written in Erlang, and
gives you the kernel's console as a terminal.

```text
[   19.520508] Run /init as init process
unkernel base shell (base-1790052c697a11d3): no distro image (no disk labelled kwroot)
base ~ # uname -a
Linux unkernel 7.3.4+ #61333373f687 Tue Nov 24 17:43:08 UTC 2026 aarch64 Linux
```

## Run it

You need Erlang/OTP 29, rebar3, and `npm` to fetch the kernel once. No C or
WebAssembly toolchain.

```sh
make fetch    # downloads unkernel.wasm (13 MB) from npm, once
make unit     # compiles the kernel's boot code ahead of time, once
make run      # the console is this terminal; Ctrl-] quits
```
