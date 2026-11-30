---
repo: "earthdaily/earthdaily-python-client"
name: "earthdaily-python-client"
description: "EarthDaily python client"
readmeQualityOk: true
url: "https://github.com/earthdaily/earthdaily-python-client"
homepage: "https://earthdaily.github.io/earthdaily-python-client/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data-science", "remote-sensing", "satellite", "stac"]
stars: 31
forks: 10
openIssues: 16
closedIssues: 41
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2023-08-03T07:26:07Z"
lastCommitAt: "2026-11-30T19:29:19Z"
lastReleaseAt: "2023-12-12T14:53:20Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 69
undervaluedScore: 35
maintainers: ["internal-python-client-app[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/92c9043c474ee9bfdd846dc74d30c111130b977843239a5fabbd26087cbd48e7/earthdaily/earthdaily-python-client"
discussionCount: 1
---

# EarthDaily Python Client

The EarthDaily Python Client is a comprehensive library for interacting with the EarthDaily Analytics platform. It provides seamless access to satellite data, STAC item management, and platform APIs through a unified interface.

EDS means Earth Data Store, the data platform behind this client. Requests go to the EarthPlatform STAC API.

## 🚀 Key Features

- **Platform API Access**: Full integration with EarthDaily platform services
- **STAC Item Management**: Complete CRUD operations for STAC items
- **Datacube Module**: Modern, self-contained datacube creation and manipulation
- **Modern Architecture**: Streamlined client design with comprehensive error handling
- **Flexible Installation**: Modular installation options for different use cases

## 📦 Installation

**Supported Python Versions**: 3.11, 3.12, 3.13, 3.14, 3.15

### Basic Installation
```bash
pip install earthdaily
```

### Recommended Installation (Platform Features)
```bash
pip install "earthdaily[platform]"
```

### Datacube Support
```bash
pip install "earthdaily[datacube]"
```

### Full Installation (All Features)
```bash
pip install "earthdaily[platform,datacube]"
```
