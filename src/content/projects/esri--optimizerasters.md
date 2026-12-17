---
repo: "Esri/OptimizeRasters"
name: "OptimizeRasters"
description: "OptimizeRasters is a set of tools for converting raster data to optimized Tiled TIF or MRF files, moving data to cloud storage, and creating Raster Proxies."
readmeQualityOk: true
url: "https://github.com/Esri/OptimizeRasters"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data-management", "python", "cloud-storage", "raster-proxies", "arcgis", "mrf", "azure", "amazon-s3-storage", "imagery", "rasters"]
stars: 140
forks: 50
openIssues: 12
closedIssues: 149
watchers: 53
contributors: 14
recentReleases: 1
createdAt: "2015-05-04T11:32:26Z"
lastCommitAt: "2026-12-17T11:25:31Z"
lastReleaseAt: "2026-12-10T11:15:18Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 74
undervaluedScore: 29
maintainers: ["abhiataero", "Chamlika"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8c6f86b9c69ebc91a33fb5b85f9cacd0ef05982b4176f85fbc8c4bda09b5e24/Esri/OptimizeRasters"
---

OptimizeRasters
===============

OptimizeRasters is a set of tools for accomplishing three tasks: converting raster data to optimized file formats, moving data to cloud storage, and creating raster proxies. The result is more efficient, scalable, and elastic data access with a lower storage cost. 

**Converting raster data to optimized formats**

OptimizeRasters converts a variety of non-optimized raster formats into optimized tiled TIFF, Cloud-Optimized GeoTIFF, or MRF formats. File conversion speeds up read performance in three ways. First, it improves the data structure, which makes data access and transfer (especially from cloud storage) more efficient. Second, it generates pyramids, which provides faster access to data at smaller scales. Third, it offers optional compression, which further reduces the amount of data stored and transmitted.  

**Moving data to cloud storage**

As part of the data conversion process, OptimizeRasters can simultaneously transfer raster data to and from cloud (or enterprise) storage, speeding up the process of getting rasters into the cloud. OptimizeRasters supports Amazon S3, Microsoft Azure, and Google Cloud storage services.
