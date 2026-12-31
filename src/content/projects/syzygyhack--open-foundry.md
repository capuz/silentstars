---
repo: "syzygyhack/open-foundry"
name: "open-foundry"
description: "open-source ontology platform for operational digital twins"
readmeQualityOk: true
url: "https://github.com/syzygyhack/open-foundry"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["digital-twin", "ontology", "apache-age", "authorization", "data-governance", "fhir", "graphql", "knowledge-graph", "openfga", "postgresql"]
stars: 159
forks: 41
openIssues: 0
closedIssues: 12
watchers: 5
contributors: 2
recentReleases: 5
createdAt: "2026-02-09T23:16:38Z"
lastCommitAt: "2026-12-30T11:00:59Z"
lastReleaseAt: "2026-12-27T18:35:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 45
maintainers: ["syzygyhack"]
openGraphImageUrl: "https://opengraph.githubassets.com/392a2332201e7b1c8ba12ec28fd33c5084f20885f27c1698659451c542503796/syzygyhack/open-foundry"
---

# Open Foundry

**An open-source ontology platform for building operational digital twins.**

Define your domain once, in a schema. Open Foundry compiles it into a governed
system: GraphQL and REST APIs, an authorization model, a transactional action
pipeline, version history, and an audit trail — with the enforcement built in
rather than bolted on.

The platform is **domain-neutral**. It ships no business concepts of its own;
everything domain-specific arrives through composable **domain packs**.

> **Maturity:** pre-1.0. Well tested and CI-gated, suitable for evaluation,
> prototyping and controlled pilots. It has not had an independent security
> audit or regulatory validation — see [`SECURITY.md`](https://github.com/syzygyhack/open-foundry/blob/HEAD/SECURITY.md) before using
> it with sensitive data.

---

## The 60-second version

You declare an object type and an action that may change it:
