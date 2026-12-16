---
repo: "bmcfee/bopp"
name: "bopp"
description: "Bounded Observation Payload Protocol"
readmeQualityOk: true
url: "https://github.com/bmcfee/bopp"
homepage: "https://bopp.readthedocs.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 4
closedIssues: 19
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-08-12T20:03:48Z"
lastCommitAt: "2026-12-16T14:42:14Z"
lastReleaseAt: "2026-12-16T14:43:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 62
maintainers: ["bmcfee", "dependabot[bot]", "johentsch"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1f91c682d32697acf596a36104eb3853967257f74d733fb738ff65d81a4f99a/bmcfee/bopp"
---

# BOPP: The Bounded Observation Payload Protocol

## Overview

**BOPP** (Bounded Observation Payload Protocol) is a high-performance, strongly typed annotation framework for audio and music signal processing data built on top of [`msgspec`](https://msgspec.dev/). It provides strict schema validation, fast JSON and MessagePack serialization, and seamless conversion to tabular formats.

### Installation

Install `bopp` from PyPI:

```bash
pip install bopp
```

To include optional `pandas` and `pyarrow` DataFrame support:

```bash
pip install "bopp[dataframe]"
```

Full documentation is hosted on [Read the Docs](https://bopp.readthedocs.io/), and the authoritative JSON Schemas are published at [bmcfee.github.io/bopp](https://bmcfee.github.io/bopp/).

### Design

BOPP annotations conform to a flexible but well-defined JSON schema. Note that Schema `1.0` defines self-contained single `Annotation` objects; corpus and annotation collection formats are outside the `1.0` schema scope.
