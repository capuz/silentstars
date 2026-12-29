---
repo: "ashlar-display/concordance"
name: "concordance"
description: "An HDMI 2.1 mode negotiation library"
readmeQualityOk: true
url: "https://github.com/ashlar-display/concordance"
homepage: "https://ashlar-display.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["display", "embedded", "hdmi", "negotiation", "contributions-welcome"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-03-22T08:05:28Z"
lastCommitAt: "2026-12-29T13:48:44Z"
lastReleaseAt: "2026-12-26T12:31:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 73
maintainers: ["DracoWhitefire", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f12b2009f6480ca1e6441b395ccc0de8c63ab01322c9779d569fb6d47867685c/ashlar-display/concordance"
---

# concordance

> **Part of [Ashlar](https://ashlar-display.org)** — a display connection stack in Rust,
> HDMI 2.1 first: from EDID parsing through mode negotiation to FRL link training.
> See [all crates](https://ashlar-display.org/crates.html).

HDMI 2.1 mode negotiation — policy layer of the display connection stack.

Given sink, source, and cable capabilities, concordance answers: "what modes can I drive
on this display, in what priority order, using what color format and bit depth?"

The library takes three caller-supplied structs — `SinkCapabilities`, `SourceCapabilities`,
and `CableCapabilities` — and runs them through a three-stage pipeline: enumerate all
candidate configurations, check each against HDMI constraints, rank the
accepted candidates according to a policy. The output is a ranked `Vec<NegotiatedConfig>`,
each entry carrying the resolved mode, color format, FRL tier, the sources of the sink's
declarations that permit it, and any non-fatal warnings. A sink that declares one timing
several times gets one candidate for it, and the entry's `ReasoningTrace` says which
declarations do not permit the configuration, and why.
