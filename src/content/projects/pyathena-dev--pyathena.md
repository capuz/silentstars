---
repo: "pyathena-dev/PyAthena"
name: "PyAthena"
description: "PyAthena is a Python DB API 2.0 (PEP 249) client for Amazon Athena."
readmeQualityOk: true
url: "https://github.com/pyathena-dev/PyAthena"
homepage: "https://pyathena.dev/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python", "dbapi", "aws", "athena", "sqlalchemy"]
stars: 496
forks: 117
openIssues: 13
closedIssues: 755
watchers: 4
contributors: 40
recentReleases: 10
createdAt: "2017-05-20T23:05:31Z"
lastCommitAt: "2027-01-02T10:38:42Z"
lastReleaseAt: "2027-01-02T08:51:43Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["laughingman7743"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/91921249/d0157da8-4ad1-4e41-9555-2dbe3321adc2"
---

# PyAthena

PyAthena is a Python [DB API 2.0 (PEP 249)](https://www.python.org/dev/peps/pep-0249/) client for [Amazon Athena](https://docs.aws.amazon.com/athena/latest/APIReference/Welcome.html).
It runs queries on Athena engine version 3 and on Athena DuckDB.

-----

## Requirements

- Python

  - CPython 3.11, 3.12, 3.13, 3.14, 3.15

## Installation

```bash
$ pip install PyAthena
```

Extra packages:

| Package       | Install command                         | Version      |
|---------------|-----------------------------------------|--------------|
| SQLAlchemy    | `pip install PyAthena[SQLAlchemy]`      | >=2.0.52     |
| AioSQLAlchemy | `pip install PyAthena[AioSQLAlchemy]`   | >=2.0.52     |
| pandas        | `pip install PyAthena[Pandas]`          | >=3.0.0      |
| Arrow         | `pip install PyAthena[Arrow]`           | >=22.0.0     |
| Polars        | `pip install PyAthena[Polars]`          | >=1.39.0     |
| PySpark       | `pip install PyAthena[Spark]`           | >=3.5.6,<3.6 |
