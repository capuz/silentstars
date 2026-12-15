---
repo: "Health-RI/img2catalog"
name: "img2catalog"
description: "Repository for a tool to help make XNAT into a FAIR Data Point"
readmeQualityOk: true
url: "https://github.com/Health-RI/img2catalog"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 11
forks: 7
openIssues: 2
closedIssues: 5
watchers: 2
contributors: 12
recentReleases: 0
createdAt: "2023-09-22T08:49:16Z"
lastCommitAt: "2026-12-15T10:05:25Z"
lastReleaseAt: "2025-09-04T15:05:36Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 85
undervaluedScore: 70
maintainers: ["TimVanMourik", "SeanBerrieHRI", "qplevier"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6a9ceded5d2ec27ac3f673aa0d1ed0fbe59265a2baf4370bcc37a56a8fe1221/Health-RI/img2catalog"
---

# `img2catalog`: From the shelves to the spotlight

This tool `img2catalog` is built to extract metadata from imaging data repositories, map it to a model class,
and export it to a catalog. The tool is set up to be modular, but it currently supports extracting metadata from 
an XNAT server, converting it to the [Health-RI Core v2 metadata model](https://github.com/Health-RI/health-ri-metadata/tree/v2.0.0),
based on DCAT-AP v3 and Health-DCAT AP,
as defined in Pydantic classes using [SeMPyRO](https://github.com/Health-RI/SeMPyRO), and either writing it 
to an RDF file, or pushing it to a [FAIR Data Point (FDP)](https://www.fairdatapoint.org/).

## Installation

`img2catalog` requires an installation of Python 3.8 or higher. It can be installed by running

```shell
pip install img2catalog
```

## Docker

A pre-built Docker image is available on GitHub Container Registry:

```sh
docker pull ghcr.io/health-ri/img2catalog:{VERSION}
```

### Run

Pass `img2catalog` arguments directly after the image name. Authentication can be supplied via environment variables (see [Environment Variables](#environment-variables)):
