---
repo: "Amsterdam/django-gisserver"
name: "django-gisserver"
description: "Django speaking WFS 2.0 to expose geo data"
readmeQualityOk: true
url: "https://github.com/Amsterdam/django-gisserver"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["django", "geodjango", "gis-server", "wfs-server", "wfs", "geojson", "ogc", "gml", "team-datadiensten"]
stars: 53
forks: 12
openIssues: 2
closedIssues: 17
watchers: 15
contributors: 15
recentReleases: 0
createdAt: "2020-02-12T13:04:37Z"
lastCommitAt: "2026-12-14T09:49:55Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 51
maintainers: ["dependabot[bot]", "jasper-jager", "pstokkink"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e59e276853e380ee6315280530d07077398705544e531b669c32d4e50187ec9/Amsterdam/django-gisserver"
---

# django-gisserver

Django speaking WFS 2.0 to expose geo data.

## Features

* WFS 2.0 Basic implementation.
* GML 3.2 output.
* Standard and spatial filtering (FES 2.0)
* GeoJSON and CSV export formats.
* Extensible view/operations.
* Uses GeoDjango queries for filtering.
* Streaming responses for large datasets.

## Documentation

For more details, see: <https://django-gisserver.readthedocs.io/>

## Test drive

* Run `docker compose up`.
* Open http://localhost:8045/ to see this works.
* Connect to http://localhost:8045/wfs/ in your GIS client (e.g. QGis) and zoom to Amsterdam.
* Add more data on the map using the Django admin, username and password are both "admin".
* PostgreSQL is available on host port `5445`.

## Quickstart

Install the module in your project:

```bash
pip install django-gisserver
```

Add it to the ``INSTALLED_APPS``:

```python
INSTALLED_APPS = [
    ...
    "gisserver",
]
```

Create a model that exposes a GeoDjango field:
