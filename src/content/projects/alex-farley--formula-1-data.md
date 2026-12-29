---
repo: "Alex-Farley/formula-1-data"
name: "formula-1-data"
description: "Formula One since 1950 as one SQLite database: every championship race, entry, qualifying session and standings table, cross-checked against independent sources on every build, with every disagreement on the record. Browse it at lapledger.org."
readmeQualityOk: true
url: "https://github.com/Alex-Farley/formula-1-data"
homepage: "https://lapledger.org"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [50, 47]
topics: ["dataset", "f1", "formula1", "motorsport", "open-data", "sports-data", "sqlite"]
stars: 5
forks: 0
openIssues: 118
closedIssues: 772
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-09-04T08:27:15Z"
lastCommitAt: "2026-12-28T23:35:54Z"
lastReleaseAt: "2026-11-24T10:56:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 63
maintainers: ["Alex-Farley", "lap-ledger-refresh[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/642fdaddbfc46aed7d26edcdb04f9211801abcc64a6abe8666c9a6bf83e8adee/Alex-Farley/formula-1-data"
---

# Lap Ledger — v2.28

**The Formula One record that says how much it can be trusted.** The world
championship, 1950–2027 — every race,
entry, qualifying session and standings table so far, and the calendar still
to run — as one normalised, queryable SQLite database. It is rebuilt from
its sources and cross-checked against independent ones on every build;
each race, entry, qualifying and standings row carries a `confidence` level
saying how far it was checked, and where two sources disagree the
disagreement is kept on the record rather than settled quietly. The JSON is
a generated export of the same tables.

**What changed in every version**, what each one exposed, and what was
deliberately not done, is in [`docs/BUILD-NOTES.md`](https://github.com/Alex-Farley/formula-1-data/blob/HEAD/docs/BUILD-NOTES.md).
The queue of work is [GitHub Issues](https://github.com/Alex-Farley/formula-1-data/issues),
ranked on the [Lap Ledger project](https://github.com/users/Alex-Farley/projects/1);
what has landed and what was declined, with the reason, is in
[`docs/LANDED.md`](https://github.com/Alex-Farley/formula-1-data/blob/HEAD/docs/LANDED.md).
