---
repo: "tigerlang/huntclaw"
name: "huntclaw"
description: "huntclaw - a very fast find-and-replace utility"
readmeQualityOk: true
url: "https://github.com/tigerlang/huntclaw"
language: "Zig"
languages: ["Zig", "Python"]
languagePcts: [76, 24]
topics: ["fast", "find-and-replace", "utility", "zig", "ziglang"]
stars: 28
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-12T06:32:48Z"
lastCommitAt: "2026-12-01T19:24:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 15
maintainers: ["tigerlang"]
openGraphImageUrl: "https://opengraph.githubassets.com/a327ad74759889f09713066bcc95c45f7d6fbcea317c2c766a03f346819ca45e/tigerlang/huntclaw"
---

# huntclaw

A find-and-replace utility with one goal: be the fastest thing you can run for
this job. Not the most features, not the prettiest output — speed. Everything
else is secondary.

Written in Zig, no runtime, no dependencies, ~260KB binary.

## Build

Requires Zig 0.16.0.

```
pip install ziglang --break-system-packages
python3 -m ziglang build --release=fast
```

The binary lands at `zig-out/bin/huntclaw`. For a Windows build from Linux/macOS:

```
python3 -m ziglang build --release=fast -Dtarget=x86_64-windows
```
or:
Download from `https://ziglang.org/download/`

If you have `zig` on PATH already, drop the `python3 -m ziglang` prefix and
just run `zig build --release=fast`.
