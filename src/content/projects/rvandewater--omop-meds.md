---
repo: "rvandewater/OMOP_MEDS"
name: "OMOP_MEDS"
description: "An ETL pipeline for transforming OMOP datasets into the MEDS format using the MEDS-Transforms library."
readmeQualityOk: true
url: "https://github.com/rvandewater/OMOP_MEDS"
homepage: "http://www.rpvandewater.com/OMOP_MEDS/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["meds", "omop", "omop-cdm", "omop-ohdsi", "meds-etl"]
stars: 6
forks: 4
openIssues: 3
closedIssues: 41
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-02-28T11:59:33Z"
lastCommitAt: "2026-12-28T12:16:44Z"
lastReleaseAt: "2025-04-14T12:45:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 91
maintainers: ["rvandewater", "florian6973"]
openGraphImageUrl: "https://opengraph.githubassets.com/3626e5d4190a642ecbf8cc2c4e0b282f9f31fcd55136bdf729521700c6c4c89f/rvandewater/OMOP_MEDS"
---

alt="omop-to-meds logo" height="300">

# MEDS OMOP ETL

An ETL pipeline for transforming Observational Medical Outcomes Partnership (OMOP) Common Data Model (CDM)
datasets into [MEDS](https://medical-event-data-standard.github.io/) using
[MEDS-Extract](https://github.com/mmcdermott/MEDS_extract).

- **OMOP CDM [5.3](https://ohdsi.github.io/CommonDataModel/cdm53.html),
    [5.4](https://ohdsi.github.io/CommonDataModel/cdm54.html) and
    [5.5](https://ohdsi.github.io/CommonDataModel/cdm55.html)**, read with
    [`omop_schema`](https://github.com/rvandewater/omop_schema).
- **CSV, gzipped CSV and Parquet**, single files or directories of shards.
- **Leakage-aware times**, code metadata from the OMOP vocabulary, and a recorded provenance for every build.

**Documentation: [rvandewater.github.io/OMOP_MEDS](https://rvandewater.github.io/OMOP_MEDS/)**

## Install

```bash
pip install OMOP_MEDS
```

Requires Python `>=3.11.4,<3.14`. Extras for parallelism and very large data are listed in
[Install](https://rvandewater.github.io/OMOP_MEDS/getting-started/install/).
