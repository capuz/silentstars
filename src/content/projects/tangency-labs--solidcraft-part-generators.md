---
repo: "tangency-labs/solidcraft-part-generators"
name: "solidcraft-part-generators"
description: "Catalogue part generators for SolidCraft: ordering code in, native SolidCraft part out, every dimension cited. Skeleton; generators arrive one at a time."
readmeQualityOk: true
url: "https://github.com/tangency-labs/solidcraft-part-generators"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-05T21:42:50Z"
lastCommitAt: "2026-12-16T16:42:05Z"
lastReleaseAt: "2026-12-12T07:15:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 45
maintainers: ["raykholo"]
openGraphImageUrl: "https://opengraph.githubassets.com/94dab8adcd9ba00167d784daadaec9a5f0c4ccde99bc3186128eef4592fc145d/tangency-labs/solidcraft-part-generators"
---

# solidcraft-part-generators: catalog part generators for SolidCraft

**A generator is a SolidCraft design you insert: type the ordering code, get the part.** `HFS5-2020-500` in, a 500 mm MISUMI
5-series 2020 extrusion out, as a native, parametric SolidCraft design. Every dimension comes from the manufacturer's
published catalog, is cited by page and table, and is checked automatically on the inserted part for every listed code.

Each generator is:

1. **A design**: the parametric SolidCraft model, kept as its **recipe** (`parametric/<design>/<design>.recipe.json`), the
   SolidCraft command list that makes it. The `.sc` model is built from the recipe by `solidcraft-cli` and never committed; CI
   builds it on every pull request and a release attaches it with its SHA-256. A generator has one design, or several when
   its shapes need different topologies (one per shape that a configuration table can't reach).
2. **A code reader**: `generator.toml` and a short Rhai script that SolidCraft runs to turn an ordering code into a
   configuration row and parameter values of the design (or a refusal that says why).
3.
