---
repo: "kushalsinha/openmhp"
name: "openmhp"
description: "Open Model Hardware Protocol: an MCP-style open protocol for AI agents to find, understand and safely operate lab and factory hardware"
readmeQualityOk: true
url: "https://github.com/kushalsinha/openmhp"
homepage: "https://www.openmhp.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-framework", "automation", "autonomous-agents", "science"]
stars: 6
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-09T23:50:29Z"
lastCommitAt: "2026-12-01T21:45:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 50
maintainers: ["kushalsinha"]
openGraphImageUrl: "https://opengraph.githubassets.com/53d702331aa44c8576f4edfd9acb0a9de623981740c34de6824b1251c4556f0a/kushalsinha/openmhp"
---

### Give AI agents a safe, shared interface to physical devices

OpenMHP is an open protocol for discovering, understanding, and operating lab instruments,
robots, and industrial equipment. MCP connects an agent to a software tool for a request and
response. OpenMHP extends that model for physical work that may run for minutes, hours, or days.

[Quickstart](https://openmhp.com/quickstart) · [Set up a lab](https://github.com/kushalsinha/openmhp#set-up-a-lab-step-by-step) · [Experiment flow](https://openmhp.com/experiment-flow) · [Design](https://openmhp.com/design) · [Architecture](https://openmhp.com/architecture) · [Roadmap](https://openmhp.com/roadmap) · [Specification](https://github.com/kushalsinha/openmhp/blob/main/SPEC.md) · [Contributing](https://github.com/kushalsinha/openmhp/blob/main/CONTRIBUTING.md)

> **MCP calls a tool. OpenMHP stays with the machine.**
>
> An OpenMHP operation acquires a lease on the device, starts a durable job, and listens for
> telemetry, progress, results, and safety events until the work is complete. The agent can
> leave and return without losing the state of the physical process.
