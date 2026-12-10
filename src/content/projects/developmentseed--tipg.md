---
repo: "developmentseed/tipg"
name: "tipg"
description: "Simple and Fast Geospatial OGC Features and Tiles API for PostGIS."
readmeQualityOk: true
url: "https://github.com/developmentseed/tipg"
homepage: "https://developmentseed.org/tipg/"
language: "PLpgSQL"
languages: ["PLpgSQL"]
languagePcts: [97]
stars: 229
forks: 39
openIssues: 19
closedIssues: 65
watchers: 7
contributors: 48
recentReleases: 0
createdAt: "2022-10-05T16:03:59Z"
lastCommitAt: "2026-12-10T18:04:09Z"
lastReleaseAt: "2025-11-17T13:56:00Z"
status: "thriving"
tags: ["community_hub"]
healthScore: 93
undervaluedScore: 41
maintainers: ["vincentsarago", "dependabot[bot]", "lhoupert"]
openGraphImageUrl: "https://opengraph.githubassets.com/41d86a827e6c1bdd85f6317d6b5b50fc9c3ddac343dd0aab5709c2bdede2e1b3/developmentseed/tipg"
discussionCount: 30
---

---

**Documentation**: <a href="https://developmentseed.org/tipg/" target="_blank">https://developmentseed.org/tipg/</a>

**Source Code**: <a href="https://github.com/developmentseed/tipg" target="_blank">https://github.com/developmentseed/tipg</a>

---

`tipg`, pronounced *T[ee]pg*, is a **Python** package that helps create lightweight OGC **Features** and **Tiles** API with a PostGIS Database backend (and experimental [DuckDB](#experimental-backends) and [PMTiles](#experimental-backends) backends). The API has been designed for [OGC Features](https://ogcapi.ogc.org/features) and [OGC Tiles](https://ogcapi.ogc.org/tiles/) specifications.

> **Note**
> This project is the result of the merge between [tifeatures](https://github.com/developmentseed/tifeatures) and [timvt](https://github.com/developmentseed/timvt).

## Install

```bash
python -m pip install pip -U
python -m pip install tipg

# or from source
git clone https://github.com/developmentseed/tipg.git
cd tipg
python -m pip install -e .
```
