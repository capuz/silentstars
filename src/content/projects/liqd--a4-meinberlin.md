---
repo: "liqd/a4-meinberlin"
name: "a4-meinberlin"
description: "The central participation platform of the city of Berlin, Germany"
readmeQualityOk: true
url: "https://github.com/liqd/a4-meinberlin"
homepage: "https://mein.berlin.de"
language: "Python"
languages: ["Python"]
languagePcts: [63]
topics: ["e-participation", "civic-tech", "berlin", "citizen-participation", "django", "liquid-democracy"]
stars: 45
forks: 6
openIssues: 1
closedIssues: 1546
watchers: 8
contributors: 34
recentReleases: 0
createdAt: "2016-12-12T13:19:42Z"
lastCommitAt: "2026-12-28T16:15:44Z"
lastReleaseAt: "2019-10-02T09:58:04Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 57
maintainers: ["glanzel", "renovate[bot]", "shn-liqd"]
openGraphImageUrl: "https://opengraph.githubassets.com/59ec25be6c055d497bd84d2808600ee510cf1c3ada395de7c17420a739e705fc/liqd/a4-meinberlin"
discussionCount: 0
---

# Participation Platform mein.berlin

mein.berlin is a participation platform for the city of Berlin, Germany. It is
based on [adhocracy 4](https://github.com/liqd/adhocracy4).

## Requirements

- Node.js (+ pnpm, installed via Corepack)
- Python 3.12 and [uv](https://docs.astral.sh/uv/getting-started/installation/)
- libmagic
- libjpeg
- libpq (only if PostgreSQL is used)
- GDAL
- SpatiaLite [with JSON1 enabled](https://code.djangoproject.com/wiki/JSON1Extension) (only if SpatiaLite is used for local development)
- Redis (required in production, optional for development)

## Installation (Development & Testing Only!)

**Note:** If you are on macOS, you need GNU sed installed for the following steps to work:

```
brew install gnu-sed
```

### Installing SpatiaLite

#### Ubuntu/Debian

```
sudo apt update && sudo apt install -y libsqlite3-mod-spatialite
```

#### macOS (with Homebrew)

```
brew update
brew install spatialite-tools
brew install gdal
```

For GeoDjango to be able to find the SpatiaLite library, add the following to your local.py:

```
SPATIALITE_LIBRARY_PATH = "/usr/local/lib/mod_spatialite.dylib"
```
