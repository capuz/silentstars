---
repo: "dnncha/pubbug"
name: "pubbug"
description: "Open-source workbench for auditing scientific papers. Reproduce calculations, challenge findings and build checks with humans and AI agents."
readmeQualityOk: true
url: "https://github.com/dnncha/pubbug"
homepage: "https://pubbug.org"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [66, 20]
topics: ["mcp", "open-science", "peer-review", "reproducible-research", "scientific-computing", "statistics"]
stars: 9
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-12-13T17:14:57Z"
lastCommitAt: "2026-12-28T12:14:01Z"
lastReleaseAt: "2026-12-16T00:01:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 62
maintainers: ["dnncha", "alectionary", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd717263ae7e9445d4552803463931f957a714d89c3ea859205afd08dbe12820/dnncha/pubbug"
discussionCount: 0
---

# PubBug

[Publish a preprint](https://pubbug.org/publish) with a version history, public calculation checks and optional AI review. [Inspect a worked example](https://pubbug.org/preprints/example?v=2) or [browse preprints](https://pubbug.org/preprints).

Drafts stay in the form until publication. Import requests use the public identifier. Each publication stores a text snapshot and optionally a PDF. Checks run on the text at publication and again when readers open the page. A match concerns only the displayed calculation. The optional review worker checks the public abstract against up to 32,000 manuscript characters. The publishing account controls revisions and withdrawal.

Deploy the store and worker using `bash scripts/deploy-store.sh` before the Atlas web release when their code changes. Use the loopback store URL for uploads. The external store proxy restricts request size.
