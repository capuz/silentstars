---
repo: "varpulis/varpulis"
name: "varpulis"
description: "The detection engine: correlation rules on the event stream you already forward, outside the SIEM. Sequences across hosts in log time, state that survives a crash. Rust, no JVM, embeddable."
readmeQualityOk: true
url: "https://github.com/varpulis/varpulis"
homepage: "https://www.varpulis-cep.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["cep", "complex-event-processing", "rust", "streaming-analytics", "detection-as-code", "detection-engineering", "event-processing", "flink-alternative", "fraud-detection", "mitre-attack"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 100
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-22T23:46:20Z"
lastCommitAt: "2026-12-22T07:54:15Z"
lastReleaseAt: "2026-03-20T12:22:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 71
maintainers: ["cpoder"]
openGraphImageUrl: "https://opengraph.githubassets.com/154ac34bab4203c0adfc6e1e82677f5bc49071f229c40f6db84b52d7aa00020f/varpulis/varpulis"
---

# Varpulis

**A complex-event-processing engine that says "this, then that, within two minutes" — and means it.**

[Language](https://github.com/varpulis/varpulis/blob/HEAD/docs/language/overview.md) · [Semantics](https://github.com/varpulis/varpulis/blob/HEAD/docs/adr/004-sase-plus-semantics.md) · [Scenarios](https://github.com/varpulis/varpulis/blob/HEAD/docs/scenarios/) · [SIEM Evasion Lab](https://github.com/varpulis/varpulis/blob/HEAD/docs/siem-evasion-lab-01-psexec.md) · [Benchmarks](https://github.com/varpulis/varpulis/blob/HEAD/docs/spec/benchmarks.md)

## Try it in your browser

Open the [playground](https://www.varpulis-cep.com/playground/), pick
*Intrusion kill chain* and press Run. Three hosts send large uploads, and one
alert comes out, for ws-17: a Word document started PowerShell, which dumped
credentials and ran discovery, in either order, and nothing blocked it before
180 MB left the host. On ws-22 the endpoint agent killed the chain, and
srv-backup's nightly uploads never followed a shell. Move ws-17's upload to
`@1900s` and the alert goes: the 30 minutes are judged in the events' own time.
The engine runs in the page, so nothing you type leaves your browser.
