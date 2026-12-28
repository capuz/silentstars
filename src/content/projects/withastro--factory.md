---
repo: "withastro/factory"
name: "factory"
description: "A software factory"
readmeQualityOk: true
url: "https://github.com/withastro/factory"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 51
forks: 14
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 32
recentReleases: 0
createdAt: "2026-08-14T01:10:36Z"
lastCommitAt: "2026-12-28T16:16:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 36
maintainers: ["matthewp", "Princesseuh", "astro-author"]
openGraphImageUrl: "https://opengraph.githubassets.com/98910472d25bc5b5e92838a91dd5dd40cae3d495ce3cc4e47debdf0b66686450/withastro/factory"
fundingLinks: ["GITHUB:https://github.com/withastro", "OPEN_COLLECTIVE:https://opencollective.com/astrodotbuild", "THANKS_DEV:https://thanks.dev/u/gh/withastro"]
discussionCount: 3
---

# Factory

A software factory: one Cloudflare Worker that receives GitHub webhooks and
routes them through a deterministic dispatcher to durable
[Flue](https://flueframework.com/) agents. Each capability (triage, review,
and more to come) is a folder of workflows, coordinators, and agents; adding a
capability means adding a folder and a routing rule.

Built by combining [withastro/astro-review](https://github.com/withastro/astro-review)
(absorbed nearly as-is — it already had this architecture) and
[withastro/triagebot-action](https://github.com/withastro/triagebot-action)
(ported from GitHub Actions to Workers).

## Scope

Factory is the triage and review automation **for the Astro repository's own
use** (`withastro/astro`): its routing rules, labels, skills, and the
release-security capability are tuned for how the Astro team works. It is
**not a general-purpose tool** for anyone to install — the package is private
by design, and the default configuration targets Astro's workflows.
