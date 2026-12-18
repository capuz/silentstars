---
repo: "startreedata/pinot-dbapi"
name: "pinot-dbapi"
description: "Python DB-API and SQLAlchemy dialect for Pinot"
readmeQualityOk: true
url: "https://github.com/startreedata/pinot-dbapi"
homepage: "https://docs.pinot.apache.org/users/clients/python"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 19
forks: 34
openIssues: 0
closedIssues: 40
watchers: 2
contributors: 28
recentReleases: 0
createdAt: "2019-02-12T02:48:56Z"
lastCommitAt: "2026-12-18T09:52:43Z"
lastReleaseAt: "2025-06-09T16:06:42Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 80
maintainers: ["dependabot[bot]", "xiangfu0", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4cd7e4bd1761ff84b1f903c9013ca6d9104eb063f2698dd06c7d8226bcb49cf/startreedata/pinot-dbapi"
---

# Python DB-API and SQLAlchemy dialect for Pinot

This module allows accessing Pinot via its [SQL API](https://docs.pinot.apache.org/users/user-guide-query/pinot-query-language).

Current supported Pinot version: `1.1.0`.

## Usage

### Using the DB API to query Pinot Broker directly:

```python
from pinotdb import connect

# this assumes 8000 is the broker port
conn = connect(host='localhost', port=8000, path='/query/sql', scheme='http')
curs = conn.cursor()
curs.execute("""
    SELECT place,
           CAST(REGEXP_EXTRACT(place, '(.*),', 1) AS FLOAT) AS lat,
           CAST(REGEXP_EXTRACT(place, ',(.*)', 1) AS FLOAT) AS lon
      FROM places
     LIMIT 10
""")
for row in curs:
    print(row)
```

For HTTPS:

```python
from pinotdb import connect

# this assumes that 443 is the broker secure https port
conn = connect(host='localhost', port=443, path='/query/sql', scheme='https')
curs = conn.cursor()
curs.execute("""
    SELECT place,
           CAST(REGEXP_EXTRACT(place, '(.*),', 1) AS FLOAT) AS lat,
           CAST(REGEXP_EXTRACT(place, ',(.*)', 1) AS FLOAT) AS lon
      FROM places
     LIMIT 10
""")
for row in curs:
    print(row)
```

Pinot also supports basic auth, e.g.
