---
repo: "NexusFox88/iso-topology"
name: "iso-topology"
description: "Draw and edit cloud architecture diagrams with a coding agent. Render a flat topology and a 2.5D isometric view from one project. Review changed connections in Git. Local CLI, MCP server and Studio."
readmeQualityOk: true
url: "https://github.com/NexusFox88/iso-topology"
homepage: "https://iso-topology.beauty/"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["d2", "diagram", "dsl", "go", "isometric", "svg", "topology", "yaml", "ai-agents", "architecture-diagram"]
stars: 330
forks: 3
openIssues: 10
closedIssues: 5
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-06-09T14:00:17Z"
lastCommitAt: "2026-12-25T01:48:59Z"
lastReleaseAt: "2026-06-16T23:44:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 23
maintainers: ["NexusFox88", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a3a70f8ddd48b6e3abc8a0460175d4fcf176c4d2be3d92bebc3e8bdddeec342/NexusFox88/iso-topology"
discussionCount: 0
promoted: true
postedAt: "2026-12-07T10:46:05.858Z"
---

iso-topology renders a flat network diagram and a 2.5D isometric view from one editable project. Let your coding agent change the wiring, review the affected ports in Git and fine-tune the layout in local Studio.

| [Trace the links in plan view](https://github.com/NexusFox88/iso-topology/blob/HEAD/docs/assets/solutions/fabric-plan.svg) | [Locate the racks in 2.5D](https://github.com/NexusFox88/iso-topology/blob/HEAD/docs/assets/solutions/fabric.svg) |
|:---:|:---:|
| [](docs/assets/solutions/fabric-plan.svg) | [](docs/assets/solutions/fabric.svg) |

**Which cable can you unplug?** Removing one uplink leaves Rack 01 connected. Removing its last cable isolates it. Both edits leave five links. `isotopo review` shows exactly which ports lost their connection.

[Compare the views](https://iso-topology.beauty/solutions/data-center-network) · [Editable project](https://github.com/NexusFox88/iso-topology/blob/HEAD/docs/assets/solutions/fabric.isotopo.json) · [Replay both edits in GitHub Actions](https://github.com/NexusFox88/iso-topology-diagrams-example/tree/main/network-review) · [Five worked examples](https://iso-topology.beauty/solutions)
