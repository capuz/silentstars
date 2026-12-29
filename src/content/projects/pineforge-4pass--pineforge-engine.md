---
repo: "pineforge-4pass/pineforge-engine"
name: "pineforge-engine"
description: "Open-source C++17 engine for backtesting and forward execution, with a versioned C ABI; Pine Script v6 runs through code generation. Checked against TradingView's own lists of trades: 11,080 comparisons, 11,080 excellent. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/pineforge-4pass/pineforge-engine"
homepage: "https://pineforge.dev"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["algorithmic-trading", "backtesting", "c-api", "cpp", "cpp17", "crypto", "deterministic", "ffi", "finance", "pine-script"]
stars: 220
forks: 54
openIssues: 10
closedIssues: 662
watchers: 21
contributors: 4
recentReleases: 0
createdAt: "2026-05-05T04:38:45Z"
lastCommitAt: "2026-12-29T13:37:46Z"
lastReleaseAt: "2026-05-31T19:06:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 34
maintainers: ["luisleo526", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f053ab70f0821c726c399a819a10ab5c97da815455bc3d0c7ec8b40bd88e8905/pineforge-4pass/pineforge-engine"
discussionCount: 1
---

> **Important**
>
> **The public test corpus is closed. Reason: TradingView's Terms of Use.**
>
> **Check PineForge with your own strategy instead:** run it in your TradingView account, export the list of trades (a paid plan can), run the same strategy in PineForge, and compare the two, trade by trade.

# PineForge

PineForge is an open source C++17 engine for deterministic backtests and forward
execution. Two runs with the same inputs produce bit-identical trade lists. The
native kernel handles order matching, fills, positions and reports. Its rules for
orders are on the page [The order machine](https://github.com/pineforge-4pass/pineforge-engine/blob/HEAD/docs/order-machine.md). Use
[`NativeStrategyHost`](https://github.com/pineforge-4pass/pineforge-engine/blob/HEAD/include/pineforge/native_host.hpp) from C++ or the
[native C API](https://github.com/pineforge-4pass/pineforge-engine/blob/HEAD/include/pineforge/native_c_api.h) to drive the kernel directly.
