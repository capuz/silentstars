---
repo: "submarcos/django-vectortiles"
name: "django-vectortiles"
description: "Mapbox VectorTiles for django, with PostGIS or Python"
readmeQualityOk: true
url: "https://github.com/submarcos/django-vectortiles"
homepage: "https://django-vectortiles.readthedocs.io"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [71, 25]
topics: ["vectortiles", "mapbox-vectortiles", "django-vectortiles", "postgis", "mapbox-vector-tile", "python", "django", "maplibre"]
stars: 59
forks: 14
openIssues: 9
closedIssues: 17
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2020-10-20T12:40:52Z"
lastCommitAt: "2026-12-04T20:27:10Z"
lastReleaseAt: "2024-11-04T16:02:00Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 71
undervaluedScore: 36
maintainers: ["submarcos", "dependabot[bot]", "Chatewgne"]
openGraphImageUrl: "https://opengraph.githubassets.com/838adab32df94f9d7de95b8613a94dbf6a1700e4340a773b8faaabb776d1ca83/submarcos/django-vectortiles"
fundingLinks: ["CUSTOM:https://www.paypal.com/paypalme/jecasta"]
discussionCount: 1
---

# Generate MapBox VectorTiles from GeoDjango models

## Directly with PostgreSQL/PostGIS 2.4+ or python native mapbox_vector_tile

## [Read full documentation](https://django-vectortiles.readthedocs.io/)

### Installation

#### Basic
```bash
pip install django-vectortiles
```

* By default, postgis database backend is required.
* Ensure you have psycopg installed

```bash
pip install psycopg  # or psycopg2
```

#### If you don't want to use Postgis and / or PostgreSQL
```bash
pip install django-vectortiles[python]
```
* This will include mapbox_vector_tiles package and its dependencies
* Set ```VECTOR_TILES_BACKEND="vectortiles.backends.python"``` in your project settings.

```python
# in settings.py

VECTOR_TILES_BACKEND = "vectortiles.backends.python"
```

### Examples

Let's create vector tiles with your city geometries.

* assuming you have ```django.contrib.gis``` in your ```INSTALLED_APPS``` and a gis compatible database backend
