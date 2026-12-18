---
repo: "cagataycali/tin"
name: "tin"
description: "Tin, a portable programming language with agents as native primitives"
readmeQualityOk: true
url: "https://github.com/cagataycali/tin"
homepage: "https://tin.ad"
language: "TypeScript"
languages: ["TypeScript", "C"]
languagePcts: [66, 23]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-15T08:48:52Z"
lastCommitAt: "2026-12-18T22:19:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 51
maintainers: ["cagataycali"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2191b1980bef30168d1b7a522501ee8c322793af46eaa332a4af531aa91878d/cagataycali/tin"
---

Tin is a programming language for agents and the robots they move.

An agent is part of the code. The compiler checks what it can touch before the program runs.
Tin is at 0.1.0. The language can still change. See the [roadmap](https://github.com/cagataycali/tin/blob/HEAD/ROADMAP.md) and [known limits](https://github.com/cagataycali/tin/blob/HEAD/SECURITY.md#known-gaps).

## Install

For macOS or Linux, with a C compiler. `tin` is one native binary.

```sh
curl -fsSL https://tin.ad/install.sh | bash
```

To build from a checkout, you need a C compiler, `gzip` and either `sha256sum` or `shasum`.
The build checks that the compiler can reproduce itself byte for byte.

```sh
sh bootstrap.sh
export PATH="$PWD/build:$PATH"
tin run examples/01-hello.tin
```

For HTTPS in the source build, run `sh scripts/install-native.sh tls` before bootstrapping.
See [how to verify the compiler seed](https://github.com/cagataycali/tin/blob/HEAD/CONTRIBUTING.md#the-seed).

## Start a project

The default project uses a mock model. You can run it offline without an API key.

```sh
tin new welcome
cd welcome
tin check main.tin
tin test main.tin
tin caps main.tin
tin run main.tin
```
