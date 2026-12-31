---
repo: "ehlersio/nhl-contracts"
name: "nhl-contracts"
description: "Open, provenance-first dataset of NHL player contracts (CC0 data, MIT code)"
readmeQualityOk: true
url: "https://github.com/ehlersio/nhl-contracts"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-10-23T16:59:10Z"
lastCommitAt: "2026-12-30T11:08:32Z"
lastReleaseAt: "2026-10-23T17:00:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 47
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ab985e184122129519035612b5c35918a0ec873d718cb0c9e3b452276ef7591/ehlersio/nhl-contracts"
---

# nhl-contracts

An open, provenance-first dataset of NHL player contracts: term, cap hit, total
value, year-by-year salary and signing-bonus structure, trade clauses, dead cap
and long-term injured reserve, with
every number tied to the public document it came from and a confidence tier that
says what kind of document that was. Conflicting reports are kept side by side,
never silently resolved.

**Data: CC0 1.0** (`LICENSE-DATA`). **Code: MIT** (`LICENSE`).

Status: first release 2026-10-23. The dataset is on the rolling
[`contracts` release](https://github.com/ehlersio/nhl-contracts/releases/tag/contracts);
the loaders below fetch it.

## Using the data

Python (`pip install nhl-contracts`; add `[parquet]` for pyarrow):

```python
import nhl_contracts

meta = nhl_contracts.timestamp()                  # updated_at, row counts, tiers
contracts = nhl_contracts.load("contracts")       # list of dicts
seasons = nhl_contracts.load("contract_seasons", fmt="parquet")   # pyarrow.Table
```

JavaScript (`npm install nhl-contracts`, Node 18+):

```js
import { load, timestamp } from "nhl-contracts";
const contracts = await load("contracts");
const clauses = await load("clauses");
```
