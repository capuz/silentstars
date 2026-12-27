---
repo: "Trevoke/the-recs-files"
name: "the-recs-files"
description: "Record-driven agentic development. The truth is in here."
readmeQualityOk: true
url: "https://github.com/Trevoke/the-recs-files"
homepage: "https://therecsfiles.dev/"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [66]
topics: ["agentic-workflow", "relate", "relate-neo4j-hackathon"]
stars: 8
forks: 1
openIssues: 8
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-02T12:52:06Z"
lastCommitAt: "2026-12-27T16:42:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 41
maintainers: ["Trevoke"]
openGraphImageUrl: "https://opengraph.githubassets.com/4396a304651741389ba0b31f61438de30a0a260dcf5a4d70c83019d71a753a55/Trevoke/the-recs-files"
---

# the-recs-files

Skills for working with an AI agent on a codebase whose records are the
source of truth.

`docs/vision.org` says what the project is for and whom it serves: the record
keeper, the person or team whose job is to manage a project's records.

> **Rework in progress:** the records are moving to a use-case-first shape,
> stored in Relate. `rework.org` holds the record keeper's rulings for it.
> Some skill text, such as the AGENTS.md seed, still describes the older
> org-file records.

## The idea

A project keeps **records**: short statements of what its system does and
why, each about one thing, with an identifier and a title that states its
substance. The records are the source of truth for the **reification**. In
this project the reification is skill text: the `recs-*` skills under
`skills/`, checked by the evals under `evals/`. The record keepers are the
source of truth for the records: a record changes only at their direction.

`AGENTS.md` says how an agent works with the records: how it cites them, how
it frames a question for the record keeper, and which comments code may hold.
Read it whole before working here.
