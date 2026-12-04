---
repo: "Dicklesworthstone/franken_alignment"
name: "franken_alignment"
description: "Safe-Rust control layer for powerful AI agents: independent helper models review the agent's outputs and compressed activations, and every tool call passes a permit gate that leaves a verifiable, replayable record."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_alignment"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["agent-control", "ai-alignment", "ai-safety", "asupersync", "authority-graph", "causal-inference", "commit-reveal", "formal-verification", "frankensuite", "metacognition"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-07T01:47:25Z"
lastCommitAt: "2026-12-04T20:29:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1359645474/a241535b-bb00-43f0-8da7-350ec15bac78"
---

# franken_alignment

**Evidence-carrying control for powerful, potentially untrusted agents. Pure Rust. Structured concurrency. Versioned judgment. Economical introspection.**

```bash
# What runs today, from a source checkout (see Installation & local verification):
git clone https://github.com/Dicklesworthstone/franken_alignment
cd franken_alignment
RCH_REQUIRE_REMOTE=1 rch exec -- cargo +nightly-2026-09-08 test --locked -p fa-reference
RCH_REQUIRE_REMOTE=1 rch exec --base HEAD --clean-overlay --no-overlay -- cargo +nightly-2026-09-08 run --locked -p xtask -- check
```
