---
repo: "kovalang-org/kjq"
name: "kjq"
description: "jq in pure Kova, 14x faster than jq on 38 public benchmarks, with a C ABI."
readmeQualityOk: true
url: "https://github.com/kovalang-org/kjq"
homepage: "https://kovalang.org"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 32
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-24T09:20:30Z"
lastCommitAt: "2026-12-29T13:37:41Z"
lastReleaseAt: "2026-12-29T10:06:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 40
maintainers: ["AaronCQL"]
openGraphImageUrl: "https://opengraph.githubassets.com/70492f97c087ae87d4fd2e8d3de325a9473ea819f0b7b289eba4ac3c2169f188/kovalang-org/kjq"
---

# kjq

**jq in pure Kova, 14x faster than jq on 38 public benchmarks, with a C ABI.**

Filters JSON with the jq language, and passes all 879 cases in jq's `.test` files. The command reads one value at a time by default, so a file of JSON records needn't fit in memory. From C, compile a filter once and reuse it.

## Quick Start

### CLI

Install `kjq` in `~/.local/bin`:

```sh
curl -fsSL https://raw.githubusercontent.com/kovalang-org/kjq/main/install.sh | sh
```

Then, use it:

```sh
printf '%s\n' '"pear,apple"' | kjq 'split(",") | sort[]'
# "apple"
# "pear"
```

### C Library

Each [release](https://github.com/kovalang-org/kjq/releases) has a `kjq-<version>-<platform>.tar.gz` archive with `kjq.h`, static and shared libraries and a `pkg-config` file. You can link it without installing Kova.

```sh
v=0.2.2 p=linux-x86_64   # or linux-arm64, macos-arm64
d=kjq-$v-$p
curl -fLO https://github.com/kovalang-org/kjq/releases/download/v$v/$d.tar.gz
curl -fLO https://github.com/kovalang-org/kjq/releases/download/v$v/SHA256SUMS
sha256sum --ignore-missing -c SHA256SUMS   # macOS: shasum -a 256 --ignore-missing -c SHA256SUMS
tar xzf "$d.tar.gz"
```

Save this as `main.c`:
