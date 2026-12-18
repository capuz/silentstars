---
repo: "0xrsydn/loker"
name: "loker"
description: "Self-hosted job aggregator with eligibility-aware search (who can apply from where), cross-source dedup, CLI and MCP"
readmeQualityOk: true
url: "https://github.com/0xrsydn/loker"
homepage: "https://tryloker.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["cli", "job-aggregator", "jobs", "mcp-server"]
stars: 12
forks: 1
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-11-18T15:39:49Z"
lastCommitAt: "2026-12-18T09:58:20Z"
lastReleaseAt: "2026-12-18T03:52:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 51
maintainers: ["0xrsydn", "dependabot[bot]", "pullfrog[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8be5c2b394aff620ef384227ca75922eae33397adab9a41c1e25c306aec8895b/0xrsydn/loker"
---

loker pulls listings from job sites and company career boards into one SQLite
file, merges the same job seen on several sources, and records where each job
is open: worldwide, listed countries, a region, required or preferred time
zones. Then it answers searches from your point of view: "open to someone in
Indonesia at UTC+7", not just "remote".

```console
$ loker search backend --country ID --tz 7 --min-verdict yes --compact --limit 2
j_06078af562  Backend Developer — Bjak · mid [backend]
    yes: ID in ID, inside UTC+7..+9 · pay n/a
    https://himalayas.app/companies/bjak/jobs/backend-developer
j_0a0b748eed  Software Engineer I - Backend — Abnormal [backend]
    yes: ID in Asia · pay n/a · 1+ yrs
    https://weworkremotely.com/remote-jobs/abnormal-software-engineer-i-backend
2 of 22 result(s), 22 with every word (22 yes, 0 maybe, 77 unknown); more with --offset 2
```

*Loker* is Indonesian slang for job openings (*lowongan kerja*). The mascot is
Koper, a pink locker.
