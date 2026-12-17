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
stars: 473
forks: 46
openIssues: 21
closedIssues: 9
watchers: 27
contributors: 5
recentReleases: 0
createdAt: "2026-10-31T05:54:07Z"
lastCommitAt: "2026-12-17T10:26:12Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors"]
healthScore: 84
undervaluedScore: 21
maintainers: ["ChazY11", "jay23606"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0a5ebd9b1aa2c4dc40db43a91f3bc0270cd9c413ab97aa79a9ec6177197bff2/ChazY11/medradar"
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
