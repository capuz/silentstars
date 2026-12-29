---
repo: "bopen/xarray-ecmwf"
name: "xarray-ecmwf"
description: "Xarray backend to map an ECMWF style request to a service onto an XArray Dataset"
readmeQualityOk: true
url: "https://github.com/bopen/xarray-ecmwf"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 15
forks: 2
openIssues: 5
closedIssues: 8
watchers: 2
contributors: 18
recentReleases: 0
createdAt: "2023-09-21T21:04:39Z"
lastCommitAt: "2026-12-29T13:39:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 63
maintainers: ["alexamici", "nicolamasotti", "GianmarcoLattaruolo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b520fbd54fafd81b8e71880dd737343e9b7a3d293de39d5e74a24fe8981ffa93/bopen/xarray-ecmwf"
---

Xarray backend to map an ECMWF style request to a service onto an Xarray Dataset

This Open Source project is build by B-Open - https://www.bopen.eu

## Features and limitations

xarray-ecmwf is a Python library and [Xarray](https://docs.xarray.dev) backend with the following functionalities:

- opens an ECMWF style request as a Xarray Dataset connected to the remote services
  - the [Climate Data Store](https://cds.climate.copernicus.eu) via [ecmwf-datastores-client](https://github.com/ecmwf/ecmwf-datastores-client): ERA5, Seasonal forecasts
  - the [Atmospheric Data Store](https://ads.atmosphere.copernicus.eu) via ecmwf-datastores-client
  - the [ECMWF Open data](https://www.ecmwf.int/en/forecasts/datasets/open-data) via [ecmwf-opendata](https://github.com/ecmwf/ecmwf-opendata): High resolution forecasts, ensemble forecast
- allows lazy loading the data and well integrated with [Dask](https://www.dask.org) and [Dask.distributed](https://distributed.dask.org)
- allows chunking the input request according to a configurable splitting strategy.
