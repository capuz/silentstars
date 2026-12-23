---
repo: "OliviaDB/oliviadb-python"
name: "oliviadb-python"
description: "OliviaDB client library for Python (published from stable releases; issues welcome)"
readmeQualityOk: true
url: "https://github.com/OliviaDB/oliviadb-python"
homepage: "https://docs.olivia-db.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T22:41:28Z"
lastCommitAt: "2026-12-23T06:12:01Z"
lastReleaseAt: "2026-12-10T20:12:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 49
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/fbe288352140cb6b9f35d9260a39f47ff4417af0f0001bb359ceb052c16242c5/OliviaDB/oliviadb-python"
---

The Python client of OliviaDB's network API and the adapters that connect agent frameworks
to OliviaDB's agent memory. Apache-2.0 (`LICENSE`).

## Quick start

A server from the core image, its generated API key and certificate, and the client
(standard library only) from PyPI:

```sh
docker run -d --name oliviadb -p 8443:8443 -v oliviadb-data:/data ghcr.io/oliviadb/oliviadb:0.6.8
until curl -fsk https://localhost:8443/readyz; do sleep 1; done
docker cp oliviadb:/data/tls/server.pem oliviadb-ca.pem
export OLIVIADB_API_KEY=$(docker exec oliviadb cat /data/api-key)
python3 -m venv .venv && . .venv/bin/activate
pip install oliviadb
```

```python
import os

from oliviadb import OliviaDbClient

db = OliviaDbClient("https://localhost:8443", api_key=os.environ["OLIVIADB_API_KEY"], ca_file="oliviadb-ca.pem")
db.remember(
    thread="t1",
    step_id="ann-1",
    text="Ann works at Acme.",
    facts=[{"entity": "Ann", "attr": "employer", "value": "Acme"}],
)
print(db.recall("Where does Ann work?", budget=300)["text"])  # the memory pack, Ann's fact first
print(db.path("ENTITY=Ann")["facts"][0]["value"])  # Acme
```
