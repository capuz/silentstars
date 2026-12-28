---
repo: "paymog/bend-kit"
name: "bend-kit"
description: "A general-purpose library for Bend 2. Each package is proved against its own laws."
readmeQualityOk: true
url: "https://github.com/paymog/bend-kit"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["bend-lang"]
stars: 19
forks: 4
openIssues: 49
closedIssues: 773
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-09-22T17:44:26Z"
lastCommitAt: "2026-12-28T14:30:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 46
maintainers: ["paymog"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2d89d841fda40e361ac1f1c3d81d9fc7a820ca7e295cd9be0f95c1dcaf3cfe5/paymog/bend-kit"
discussionCount: 0
---

# bend-kit

Packages for Bend 2 that Base does not include. Each package has its own laws and its own hub version. Networking came first, so `http` and the packages under it are the most complete. [ROADMAP.md](https://github.com/paymog/bend-kit/blob/HEAD/ROADMAP.md) is the backlog.

Browse the [website](https://bend-kit.paymahn.workers.dev/) for package documentation and the Markdown playground.

This project was called bend-net. The old hub names, `bend-net-*`, still resolve. They get no new versions.

Licensed under Apache-2.0. See [LICENSE](https://github.com/paymog/bend-kit/blob/HEAD/LICENSE). [Contributing](https://github.com/paymog/bend-kit/blob/HEAD/CONTRIBUTING.md). [Security](https://github.com/paymog/bend-kit/blob/HEAD/SECURITY.md).

## Install

You need [Bend 2.0.38 or newer](https://bend-lang.com/install.sh) and [Bun 1.4.2](https://bun.sh/docs/installation). macOS or Linux, including WSL. Windows is not supported.

```bend
import Base
import bend-kit-bytes@0.4.1.0/bytes.bend as Bytes

def show(r: Bytes.Bytes & U32) -> IO(Unit):
  (b, n) = r
  IO.print(U32.show(n) ++ " " ++ Bytes.to_string(b))

def main() -> IO(Unit):
  show(Bytes.length(Bytes.from_string("hi")))
```
