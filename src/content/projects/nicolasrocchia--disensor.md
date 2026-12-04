---
repo: "NicolasRocchia/disensor"
name: "disensor"
description: "Adversarial AI code review that declares what the round could not close. Python CLI + GitHub Action, MIT."
readmeQualityOk: true
url: "https://github.com/NicolasRocchia/disensor"
homepage: "https://disensor.dev"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["ai", "ai-code-review", "ci", "claude-code", "code-quality", "code-review", "developer-tools", "devops", "github-actions", "json-schema"]
stars: 6
forks: 0
openIssues: 32
closedIssues: 55
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-11T15:03:03Z"
lastCommitAt: "2026-12-04T19:53:07Z"
lastReleaseAt: "2026-09-16T16:37:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 91
undervaluedScore: 55
maintainers: ["NicolasRocchia", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1331051887/0d289c73-eaca-471a-a36f-133095d9d9b8"
---

# disensor

Your AI wrote the code. Another AI reviewed it. What happened in that review
ends up as a JSON file in your repo, next to the code it judges.

*Este documento también está [en español](https://github.com/NicolasRocchia/disensor/blob/main/README.es.md).*

Not a green badge. Not a coverage score. A versioned record of what the review
could not establish: which findings were verified and against what, which were
refuted, what could not be executed, and what still rests on someone's
judgement. The record says who generated the change, who reviewed it and from
which model family, over which commits, with which brief, and who accepted the
residual risk. It lists residue, not coverage: it aims the human reviewer's
scrutiny instead of reading as a seal of quality. A CLI validates it, and a CI
gate stops the pull request when the change calls for a record and the record
is missing, generic, or does not match the change the pull request makes.

The limit, said once: the machine checks the shape and the coherence of the
record, not whether it is true. A made-up declaration with the right shape
passes, and human sampling is the only thing that catches it.
