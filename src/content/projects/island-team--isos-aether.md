---
repo: "Island-Team/isos-aether"
name: "isos-aether"
description: "Open platform for building robot agents with adaptive hardware capabilities, AI models, reusable skills, and inspectable experiments."
readmeQualityOk: true
url: "https://github.com/Island-Team/isos-aether"
homepage: "https://www.os-island.com/en/about/island-os"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [53, 34]
stars: 20
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 8
recentReleases: 4
createdAt: "2026-10-20T09:06:08Z"
lastCommitAt: "2026-12-12T18:54:57Z"
lastReleaseAt: "2026-11-10T14:24:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["Ashex-x"]
openGraphImageUrl: "https://opengraph.githubassets.com/b513a5e7ceb0ba7bfd6d0991d3f97452ed8e303f4e5ddf1c456862e70e844930/Island-Team/isos-aether"
---

# IsOS

IsOS (Island OS) is an open-source platform for building embodied AI harnesses. A saved graph describes how models, device adapters, and operator controls work together as one deployment. A deployment has two phases. Initialization follows Build → Apply → Launch, and runtime begins when Launch confirms readiness.

[中文][doc:project:zh] | [Documentation][doc:docs]

## Deployment lifecycle

**Initialization.** Build makes the programs and required packages available, including from verified releases. Apply verifies the selected graph revision and prepares configuration from those inputs. Launch starts the applied deployment and waits for the owners and any managed services to be ready.

**Runtime.** After Launch confirms readiness, the owners execute the graph and the manager tracks the run. Operators monitor status and logs and use Stop to end the deployment. [System architecture][doc:system.overview]
