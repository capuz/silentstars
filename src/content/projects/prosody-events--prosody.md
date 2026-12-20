---
repo: "prosody-events/prosody"
name: "prosody"
description: "Event sourcing library with persistent timers that isolates per-key failures"
readmeQualityOk: true
url: "https://github.com/prosody-events/prosody"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 6
forks: 1
openIssues: 28
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-02T17:15:05Z"
lastCommitAt: "2026-12-20T08:41:00Z"
lastReleaseAt: "2026-08-19T00:59:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 55
maintainers: ["hadronzoo", "dependabot[bot]", "loadingalias"]
openGraphImageUrl: "https://opengraph.githubassets.com/abf8b75acd62781033afefd90e4a14d0e49cdaec239873bf7b7b16c41ad3b21b/prosody-events/prosody"
---

# Prosody

Event sourcing treats the log as the primary source of truth: each change is appended as an immutable record, and
consumers derive their own views by processing the stream. This model decouples producers from consumers — a new
consumer can be added without any producer changes, and a consumer can be rebuilt from scratch by replaying the log.

The pattern comes with operational constraints that the architecture does not answer on its own. The log delivers
messages at least once, so consumers must handle duplicates. Per-key ordering must be preserved, which means a failing
message cannot be skipped — without intervention, it blocks all subsequent messages for that key. Partitions are shared
across many keys, so a burst of activity on one key can delay every other key on the same partition. Under sustained
failure rates, retries generate their own demand and crowd out new work. Consumers that write back to the source need a
way to avoid processing their own events. Async event chains are also difficult to observe: correlating a single user
action across multiple downstream consumers requires explicit trace context propagation.
