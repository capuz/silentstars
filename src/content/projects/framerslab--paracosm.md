---
repo: "framerslab/paracosm"
name: "paracosm"
description: "Digital twin API in TypeScript. Run what-ifs for people, teams and worlds with AI agents, then fork and compare the futures."
readmeQualityOk: true
url: "https://github.com/framerslab/paracosm"
homepage: "https://paracosm.agentos.sh"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["agentos", "ai-agents", "ai-simulation", "emergent-behavior", "multi-agent", "personality", "simulation", "hexaco", "swarm", "world-modeling"]
stars: 39
forks: 5
openIssues: 20
closedIssues: 39
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-12T17:38:18Z"
lastCommitAt: "2026-12-05T19:44:09Z"
lastReleaseAt: "2026-04-15T22:01:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 92
undervaluedScore: 43
maintainers: ["jddunn", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b28f841567d09c581e2a053dadfca94bce8a2cc43562797ad6a06374332f5eb/framerslab/paracosm"
fundingLinks: ["GITHUB:https://github.com/framerslab", "CUSTOM:https://frame.dev"]
---

&nbsp;·&nbsp;
  &nbsp;·&nbsp;

---

Paracosm compiles a JSON scenario draft (or a prompt, or an extracted document) into a runnable multi-agent world. The kernel reproduces byte-for-byte. The LLM Event Director writes each timeline’s unscripted crises from what happens in it. Snapshot any turn, fork with a different actor, seed, or custom event, and the branch streams alongside the trunk: the contrast is visible in the artifact, not promised in copy.

---

## Digital twins: subjects and interventions

For simulations that revolve around a single subject under an intervention, paracosm exposes a `DigitalTwin` subpath plus `SubjectConfig` and `InterventionConfig` as first-class input primitives. The subject can be a persona: a person with a HEXACO personality, a profile and conditions, with a product change as the intervention.
