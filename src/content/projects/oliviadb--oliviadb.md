---
repo: "OliviaDB/oliviadb"
name: "oliviadb"
description: "The hierarchical database that stores your business the way your app sees it. One read per customer, ACID transactions, field-level grants for AI agents, IMS DL/I compatible."
readmeQualityOk: true
url: "https://github.com/OliviaDB/oliviadb"
homepage: "https://olivia-db.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["acid", "ai-agents", "cobol", "database", "dli", "hierarchical-database", "ims", "rust"]
stars: 17
forks: 13
openIssues: 432
closedIssues: 502
watchers: 3
contributors: 5
recentReleases: 10
createdAt: "2026-12-02T22:41:08Z"
lastCommitAt: "2026-12-22T19:28:35Z"
lastReleaseAt: "2026-12-10T20:10:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 89
undervaluedScore: 58
maintainers: ["Good-karma-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/796016553d4a6f737fcf395f4c568807f7ad24695246c0ebfcd95639de515287/OliviaDB/oliviadb"
---

&nbsp;
  &nbsp;
  &nbsp;
  &nbsp;
  &nbsp;

  &nbsp;
  &nbsp;
  &nbsp;

  &nbsp;
  &nbsp;
  &nbsp;

  &nbsp;
  &nbsp;
  &nbsp;
  &nbsp;

OliviaDB keeps each customer, order or policy on disk as one tree: the record, then its children,
then theirs. Your service reads a whole customer in one call and changes it in serializable
transactions; your AI agents use the same data under field-level grants; programs written for
IMS DL/I run against it unchanged.

* **One read per aggregate.** A customer with its accounts, cards and latest transactions is one
  key range. Over the native protocol that is 1.78 times PostgreSQL's throughput on the same
  workload ([method and raw records](https://github.com/OliviaDB/oliviadb/blob/HEAD/docs/performance.md)).
* **ACID by default.** Every write is a serializable transaction; several writes commit all or
  none, across aggregates.
* **The schema is the model.** Aggregates, indexes and access profiles live in one `.olv` file;
  the clients for Rust, Java, TypeScript and Python read and write typed trees
  ([typed clients](https://github.com/OliviaDB/oliviadb/blob/HEAD/docs/typed-clients.md)).
