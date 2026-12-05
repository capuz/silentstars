---
repo: "SermetPekin/evdspy-repo"
name: "evdspy-repo"
description: "Python interface to make requests from EVDS API Server.  Fast, efficient and user friendly solution. Caches results to avoid redundant requests. Creates excel files reading configuration text file that can be easily created from the menu or console. Provides visual menu to the user. It is extendable and importable for user's own python projects."
readmeQualityOk: true
url: "https://github.com/SermetPekin/evdspy-repo"
homepage: "https://evdspy-repo.readthedocs.io/en/latest/home.html"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["api", "evds", "python", "evdsapi", "cbrt", "edds", "tcmb", "cbrtedds", "evdspy", "evdspython"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-10-20T21:27:21Z"
lastCommitAt: "2026-12-05T12:28:25Z"
lastReleaseAt: "2024-08-02T07:18:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 66
maintainers: ["SermetPekin"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8cdddd49aac5c8f4c373d78af71249e48df9486376d3b1d4bb14e36303c11f9/SermetPekin/evdspy-repo"
discussionCount: 1
---

## Documentation
[Documentation](https://evdspy-repo.readthedocs.io/en/latest/home.html)

## evdspy

### installation
    pip install evdspy -U

### Updated on this version (2.2.0)
- **Built-in pagination** (`paginate=True` by default): `get_series` / `get_series_exp` automatically page backwards past EVDS's 1,000-row response limit so long daily/weekly ranges never silently lose history.
- **Consistent dates & flexible date inputs**: `Tarih` is always used as the date column (never `index`), `parse_dates=True` (default) normalizes all frequencies and aggregations into clean period-start `Timestamp`s, and `start_date`/`end_date` accept ISO `"YYYY-MM-DD"`, `datetime.date`/`datetime.datetime`, and `"DD-MM-YYYY"`.
- **Lazy `EVDS_API_KEY` resolution**: `EVDS_API_KEY` is read at request time rather than import time, so calling `load_dotenv()` or setting `os.environ["EVDS_API_KEY"]` after `import evdspy` works immediately.
- **Typed exceptions**: raises `EvdsAuthError`, `EvdsEmptyDataError`, and `EvdsRequestError` (all inheriting from `EvdsError`) instead of returning `False`/`None`.
