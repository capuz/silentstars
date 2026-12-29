---
repo: "timonwong/cyksuid"
name: "cyksuid"
description: "Fast Python implementation of KSUID (K-Sortable Globally Unique IDs) using Cython"
readmeQualityOk: true
url: "https://github.com/timonwong/cyksuid"
language: "Python"
languages: ["Python", "Cython"]
languagePcts: [62, 20]
topics: ["coordination", "python", "uuid", "sortable", "ksuid"]
stars: 53
forks: 4
openIssues: 1
closedIssues: 7
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2017-06-24T11:59:25Z"
lastCommitAt: "2026-12-29T08:07:08Z"
lastReleaseAt: "2026-12-24T04:03:27Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 41
maintainers: ["dependabot[bot]", "timonwong", "luhenry"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d6c4c17b07fba49d08d98d417cfa6738745bb8bd768d7d1a85af56697bd6aa4/timonwong/cyksuid"
---

# CyKSUID

A high performance Cython implementation of
[KSUID](https://github.com/segmentio/ksuid) (K-Sortable Globally Unique
IDs).

## Badges

## LICENSE

New BSD. See [License
File](https://github.com/timonwong/cyksuid/blob/master/LICENSE).

## Install

`cyksuid` is on the Python Package Index
([PyPI](https://pypi.org/project/cyksuid)):

```bash
pip install cyksuid
```

## Dependencies

`cyksuid` supports Python 3.7+ with a common codebase. It is developed
in Cython, but requires no dependency other than CPython and a C
compiler.

## Sample Usage

### v1 API

```python
from cyksuid import ksuid, parse

uid = ksuid.ksuid()

uid.bytes       # b'\x0f\xd4oB\x81I\xe5\x8d\x95\xb5\xeb\xbc"\xa0\xcd\xfe)N\xe0I'
uid.hex         # '0fd46f428149e58d95b5ebbc22a0cdfe294ee049'
uid.datetime    # datetime.datetime(2022, 10, 12, 13, 12, 34)
uid.timestamp   # 1665580354
uid.encoded     # b'2G2IfS6177qFICE3w10eMjgYu89'

parse(uid.encoded)
```
