---
repo: "antoniogiacomelli/RK0"
name: "RK0"
description: "RK0 | The Real-Time Kernel '0'"
readmeQualityOk: true
url: "https://github.com/antoniogiacomelli/RK0"
homepage: "https://antoniogiacomelli.github.io/RK0/"
language: "C"
languages: ["C"]
languagePcts: [92]
topics: ["arm", "armv7m", "c", "embedded", "real-time", "rtos", "operating-system", "armv6m", "assembly", "thumb2"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 3
createdAt: "2025-03-25T02:25:54Z"
lastCommitAt: "2026-12-07T12:28:35Z"
lastReleaseAt: "2026-12-04T08:04:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 72
maintainers: ["antoniogiacomelli"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/954389533/3ec1f5dc-d014-4ed7-ab4b-586adca015de"
---

***

## Zero surprises: Not a minimal RTOS...

Truly architected, RK0 grew out of my experience in industry to target a common problem. In embedded real-time systems, coordination rules often end up scattered across application code, as a combination of overgeneric primitives (semaphores, queues, etc.).

When application assembles a coordination protocol from generic primitives, it takes on responsibility for defining and preserving the interaction’s semantics. The protocol’s correctness and timing behaviour can depend on assumptions that are neither expressed nor enforced by the primitives. The meaning of a composition depends on conventions that become harder to recover as the system evolves and the behaviour drifts, as 'unrelated' changes affect the interleaving of kernel calls.  **I named this as semantics displacement.**

#### Useful references

* [Interaction-oriented design principles](https://github.com/antoniogiacomelli/RK0/wiki/Interaction%E2%80%90oriented-Services#no-fancy-words-an-original-design-principle): explains details of the design approach that mitigates semantics displacement.
