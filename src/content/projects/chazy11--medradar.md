---
repo: "ChazY11/medradar"
name: "medradar"
description: "Evidence-first medical device intelligence: 5.26M UDI records, 510(k), MAUDE, trials, patents and papers on one server-rendered site — every number traceable to its source."
readmeQualityOk: true
url: "https://github.com/ChazY11/medradar"
homepage: "https://medradar.icu"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["fda", "medical-devices", "openfda", "python", "research", "sec-edgar", "clinicaltrials", "data-science", "evidence-based", "medical-technology"]
stars: 498
forks: 45
openIssues: 27
closedIssues: 2
watchers: 27
contributors: 3
recentReleases: 0
createdAt: "2026-10-31T05:54:07Z"
lastCommitAt: "2026-12-14T18:53:30Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors"]
healthScore: 80
undervaluedScore: 19
maintainers: ["ChazY11"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc53d50c928a38f366ca5e4237f1bbcd4a292b4ff54786b0dba28a575dff1ede/ChazY11/medradar"
discussionCount: 6
---

## Live radar: what arrived today (RADAR-001)

A second surface watches public regulatory and research sources and answers one question a day:
**what arrived that is worth a look?**

* **Admission, not a river.** Every record is judged on separate dimensions (source, domain,
  relevance, confidence, date precision). On a measured day 1,660 records arrived and 17 were
  worth reading; the feed says so instead of showing 1,660 rows.
* **A daily digest** on the front page: what arrived, the top five with one line each, safety
  and recalls, what waits for a human, and the caveats (future-dated records, near-duplicates,
  sources blocked by policy). Nothing in it is model-generated; every line points at a record
  you can open and check.
* **Watchlists** save the filter you are looking at, with a live count.
* **Company pages** answer "what happened at Philips recently", not "how many rows exist".
* **A review workflow** (NEW / REVIEWING / CONFIRMED / DISMISSED + note, with an audit trail).
  Human decisions live in their own `human.db`; the evidence ledger stays append-only and is
  opened read-only by every web request, so no button can corrupt it.
