---
repo: "leonardovida/duckdb-sqlalchemy"
name: "duckdb-sqlalchemy"
description: "Production-ready SQLAlchemy dialect for DuckDB and MotherDuck with operational defaults and migration support from duckdb_engine."
readmeQualityOk: true
url: "https://github.com/leonardovida/duckdb-sqlalchemy"
homepage: "https://leonardovida.github.io/duckdb-sqlalchemy/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["analytics", "database", "dialect", "duckdb", "motherduck", "olap", "python", "sqlalchemy", "alembic", "data-engineering"]
stars: 21
forks: 2
openIssues: 1
closedIssues: 7
watchers: 0
contributors: 27
recentReleases: 0
createdAt: "2025-12-11T22:45:33Z"
lastCommitAt: "2026-12-18T09:57:24Z"
lastReleaseAt: "2026-03-22T16:26:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 64
maintainers: ["leonardovida", "Madhu94", "dhirschfeld"]
openGraphImageUrl: "https://opengraph.githubassets.com/d87eff850a5bd4ec8869346741a4a32abaf2dc3a1c03cfd1c043e5c5996d1973/leonardovida/duckdb-sqlalchemy"
---

# DuckDB SQLAlchemy

**SQLAlchemy for DuckDB and MotherDuck**

[Docs](https://leonardovida.github.io/duckdb-sqlalchemy/) ·
[Examples](https://github.com/leonardovida/duckdb-sqlalchemy/tree/main/examples) ·
[Migration guide](https://leonardovida.github.io/duckdb-sqlalchemy/migration-from-duckdb-engine.html) ·
[Releases](https://github.com/leonardovida/duckdb-sqlalchemy/releases)

The `duckdb-sqlalchemy` dialect adds `duckdb://` support to `create_engine()`.
Query Parquet files with SQLAlchemy Core, map tables to Python classes with
the ORM, and manage schema changes with Alembic.

## Installation

DuckDB and SQLAlchemy are installed automatically.

```sh
python -m pip install duckdb-sqlalchemy
```

## Create a DuckDB engine

Use an in-memory database to run a query without a server, credentials, or input files.

```python
from sqlalchemy import create_engine, text

engine = create_engine("duckdb:///:memory:")

with engine.connect() as conn:
    total = conn.execute(
        text("SELECT sum(i) FROM range(1, :stop) AS t(i)"), {"stop": 6}
    ).scalar_one()
    print(total)  # 15
```
