---
repo: "Team-silvortex/gewyvern"
name: "gewyvern"
description: "Protocol-aware eBPF network debugging for Linux. Diagnose where flows break — and why."
readmeQualityOk: true
url: "https://github.com/Team-silvortex/gewyvern"
homepage: "https://team-silvortex.github.io/gewyvern/"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-16T05:27:58Z"
lastCommitAt: "2026-12-26T23:44:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 77
maintainers: ["chiharu-kiryu"]
openGraphImageUrl: "https://opengraph.githubassets.com/43ab0ba67f58258e8839e14bb31b80564e2df083fff81774edb17928cc07138d/Team-silvortex/gewyvern"
---

# Gewyvern & GewyLang v2.9.x

**Gewyvern is a network debugger. [GewyLang](https://github.com/Team-silvortex/gewyvern/blob/HEAD/GEWYLANG.md) is the language
you use to tell it what to look for.** Describe the steps you expect in a
protocol exchange. Gewyvern compares them with events from Linux eBPF or
supplied data and shows where the evidence runs out.

**[Try GewyLang in your browser](https://team-silvortex.github.io/gewyvern/)** ·
[Run the CLI](#run-it-locally) · [Tour the language](https://github.com/Team-silvortex/gewyvern/blob/HEAD/GEWYLANG.md) ·
[Write .gewy with an AI agent](https://github.com/Team-silvortex/gewyvern/blob/HEAD/docs/gewylang-agent.md) ·
[See live capture coverage](https://github.com/Team-silvortex/gewyvern/blob/HEAD/docs/protocol-capability-map.md)

## Start Here

**Did Cassandra return an error?** Here is the entry point of a real
[GewyLang program](https://github.com/Team-silvortex/gewyvern/blob/HEAD/protocols/cassandra/error/main.gewy). It calls a function
that defines what would count as an error reply within a five-second window.
