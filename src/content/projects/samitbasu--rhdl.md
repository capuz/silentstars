---
repo: "samitbasu/rhdl"
name: "rhdl"
description: "A Hardware Description Language based on the Rust Programming Language"
readmeQualityOk: true
url: "https://github.com/samitbasu/rhdl"
language: "Verilog"
languages: ["Verilog", "Rust"]
languagePcts: [72, 28]
stars: 338
forks: 24
openIssues: 28
closedIssues: 5
watchers: 11
contributors: 5
recentReleases: 0
createdAt: "2023-09-02T18:00:16Z"
lastCommitAt: "2026-12-19T05:19:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 31
maintainers: ["samitbasu", "matte1"]
openGraphImageUrl: "https://opengraph.githubassets.com/90c04a31337ce3463d170d12c1ca8a708d80a69bb82dde80a632d7d4ec049ea7/samitbasu/rhdl"
---

# rhdl
A Hardware Description Language based on the Rust Programming Language

# Status

This turned out to be a complete rewrite of `rust-hdl` from the ground up.  The goal is
to satisfy four key capabilities, all of which were missing in `rust-hdl`:

- High performance simulation
- "It's just Rust" syntax
- Trivial reusability
- Support for enums with payloads

## High performance simulation

The high performance simulation issue is quite important.  As you build larger and
more complicated/complex designs, the simulation time becomes a limiting factor for
writing comprehensive test benches and running designs through thorough software 
validation.  To first order, RHDL is roughly 1 to 2 orders of magnitude faster than
RustHDL.

## "It's Just Rust" syntax

RustHDL was essentially a set of structured patterns to help you write hierarchical
strongly typed Verilog.  But it resulted in several strange "rules" that you needed
to remember such as
- signals need to be read from `.val()` and written to `.next`
- local signals are needed for all temporary variables/bindings
- connecting signals and data from multiple modules was fairly complicated
