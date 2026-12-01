---
repo: "Sh4d1/aozig"
name: "aozig"
description: "Advent Of Code (AoC) helper for Zig"
readmeQualityOk: true
url: "https://github.com/Sh4d1/aozig"
language: "Zig"
languages: ["Zig"]
languagePcts: [100]
topics: ["advent-of-code", "aoc", "helper", "zig"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-12-01T10:09:53Z"
lastCommitAt: "2026-12-01T21:44:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["Sh4d1"]
openGraphImageUrl: "https://opengraph.githubassets.com/5cf128420c642b5a808f582a11667a6c574287c90529d00229efb384a0ab24e5/Sh4d1/aozig"
---

# aozig

`aozig` is an Advent of Code wrapper for Zig projects. It requires Zig 0.17.1 or later.

This repository also includes solutions for 2023, 2025 and 2026 (`src/2023`, `src/2025`, `src/2026`) so you can see a complete setup in action. The 2023 solutions were written for an older Zig and no longer build.

## How puzzles should look

Each puzzle module lives at `src/<year>/dayN.zig` next to its input `dayN.txt`. The runtime expects the following interface:

- `pub fn parse(data: []const u8) !T` – mandatory parser for part 1 (and part 2 if you don’t define `parse2`).
- `pub fn solve1(parsed: T) U` – part 1 solver.
- `pub fn solve2(parsed_or_other: anytype) U` – part 2 solver. If you define `parse2`, the runtime feeds its result into `solve2`; otherwise it reuses the value returned by `parse`.
- `pub fn parse2(data: []const u8) !T2` – optional specialised parser solely for part 2.
- Optional `pub var alloc: std.mem.Allocator = ...;` – if present the runtime assigns the day-specific allocator before calling any parse/solve function.
