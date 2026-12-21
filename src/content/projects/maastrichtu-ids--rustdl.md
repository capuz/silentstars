---
repo: "MaastrichtU-IDS/rustdl"
name: "rustdl"
description: "Rust-based OWL DL reasoner"
readmeQualityOk: true
url: "https://github.com/MaastrichtU-IDS/rustdl"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 26
forks: 6
openIssues: 7
closedIssues: 270
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-05-24T15:06:44Z"
lastCommitAt: "2026-12-21T19:48:43Z"
lastReleaseAt: "2026-06-22T14:34:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 47
maintainers: ["micheldumontier", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b6df48864ee322741b9a38d19b994af8cf3adb19b843447e8f54417d7da2e82/MaastrichtU-IDS/rustdl"
---

# rustdl

A **sound** OWL 2 DL (SROIQ) reasoner in Rust. Konclude-style hybrid: a
consequence-based **saturation** engine handles the EL-ish fragment, a
**tableau** + hypertableau **wedge** handles the rest of SROIQ, and an
orchestrator picks per query. Parsing and the OWL model come from
[`horned-owl`](https://github.com/phillord/horned-owl).

## Status

A working classifier, consistency checker, and instance reasoner for SROIQ(D)
with first-class data properties.

- **Sound.** Every reported subsumption is a genuine entailment.
- **Consistent.** Consistency via a consequence-based ABox-saturation pre-check
  plus the tableau.
- **Completeness.** On the EL/Horn fragment with no timeout the hierarchy is
  complete by construction; beyond it the classifier trusts the wedge's `Sat`
  verdicts — empirically near-complete on the measured corpus, not *provably*
  complete.
- **Proofs.** A step-level, rule-by-rule proof tree for any entailment — a
  checkable certificate of soundness on the EL/Horn fragment.
- **Explain.** A responsible-axiom set for any entailment (minimal guaranteed on the
  EL/Horn fragment, and said so when it is not), narrowable to the responsible fragment.
