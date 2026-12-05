---
repo: "saketlab/seqout"
name: "seqout"
description: "R and Python interface to seqout.org"
readmeQualityOk: true
url: "https://github.com/saketlab/seqout"
homepage: "https://seqout.org/cli/"
language: "Python"
languages: ["Python", "R"]
languagePcts: [48, 40]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2026-03-24T15:02:54Z"
lastCommitAt: "2026-12-05T12:22:22Z"
lastReleaseAt: "2026-12-03T12:43:34Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 51
maintainers: ["amkhrjee", "saketkc"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1190726703/09a7ec1a-2ddf-4a64-ab3c-262cf41c46b5"
---

Clients for [seqout.org](https://seqout.org), which aggregates study metadata from
GEO, SRA, ENA, DDBJ, ArrayExpress, GEA and GSA. 

Seqout searches every database, resolves an accession to its records in every archive, gives harmonised sample metadata, and reads GEO supplementary files as counts matrices.

## CLI

Install with `uv`:

```bash
uv tool install seqout
```

or with `pip`:

```bash
pipx install seqout
```
Use the CLI to search, download data and look up similar datasets.

```bash
seqout search "liver cancer scRNA" --organism "Homo sapiens"
seqout show GSE151530
seqout similar GSE151530
seqout download GSE151530
seqout metadata GSE151530 --enriched -o samples.csv
seqout counts GSE297547 -s GSM8994520 -o pbmc.h5ad
```
Learn more about the CLI here: [https://seqout.org/cli/python/cli](https://seqout.org/cli/python/cli/) 

## Python client

Install the Python package with `uv` or `pip`.

```bash
uv add seqout

pip install seqout
```

To use in your scripts:

```python
from seqout import connect

sq = connect()
sq.search("liver cancer scRNA", organism="Homo sapiens")
sq.get("GSE151530").samples
```

Learn more here: [seqout.org/cli/python](https://seqout.org/cli/python/)
