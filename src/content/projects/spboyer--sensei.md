---
repo: "spboyer/sensei"
name: "sensei"
description: "Skill for iteratively improving SKILL.md frontmatter compliance using the Ralph loop pattern"
readmeQualityOk: true
url: "https://github.com/spboyer/sensei"
homepage: "https://spboyer.github.io/sensei/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [67]
topics: ["claude", "copilot", "gemeni", "skills", "quality", "testing-tools"]
stars: 61
forks: 8
openIssues: 12
closedIssues: 58
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-02-02T18:32:09Z"
lastCommitAt: "2026-12-21T19:49:53Z"
lastReleaseAt: "2026-12-14T18:07:15Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 94
undervaluedScore: 49
maintainers: ["spboyer"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cca70ffb58c1212aadb2c46d9035b9eca82eb52d99932156f93bc6e88c15f37/spboyer/sensei"
---

# Sensei

> "A true master teaches not by telling, but by refining." - The Skill Sensei

Sensei is an evidence engine for [Agent Skills](https://agentskills.io/specification.md).
It validates portable frontmatter, checks host compatibility, analyzes the full
skill resource graph, suggests authoring improvements with the
[Ralph loop pattern](https://github.com/spboyer/sensei/blob/HEAD/references/loop.md), and optionally measures observed host
behavior against a baseline.

**Specification versus advice:** `score` keeps portable diagnostics in `specChecks`
and optional Sensei recommendations in `checks`, including license/version suggestions.
Additive `findings` and `profiles` distinguish portable specification, host
compatibility, information architecture, behavioral evidence, safety/supply
chain, and lifecycle health.
The standard requires only `name` and `description`; 150 characters, 60 words,
`WHEN:`, type prefixes, and the 500-token target are heuristics, not normative rules.
Static scores and proof artifacts are neither observed activation nor security audits.
Unavailable evidence stays `unknown`; it never becomes a success-shaped default.
