---
repo: "osmberlin/strassenraumkarte"
name: "strassenraumkarte"
description: "Map style and processing pipeline for the Straßenraumkarte, a detailed urban street space map"
readmeQualityOk: true
url: "https://github.com/osmberlin/strassenraumkarte"
homepage: "https://strassenraumkarte.osm-berlin.org"
language: "PLpgSQL"
languages: ["PLpgSQL"]
languagePcts: [59]
topics: ["openstreetma", "osm"]
stars: 12
forks: 2
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-08-01T10:06:35Z"
lastCommitAt: "2026-12-20T09:35:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 49
undervaluedScore: 12
maintainers: ["SupaplexOSM", "tordans"]
openGraphImageUrl: "https://opengraph.githubassets.com/464c2c03ac92352899f2bb4251b925e4016ccc9164dfb50b04a54bfe6cb7b05e/osmberlin/strassenraumkarte"
---

# Straßenraumkarte (Street Space Map)

The *Straßenraumkarte* is a map style with a particular focus on the spatial organisation of urban and street space — especially carriageways and objects in the public realm, as well as urban land use. It was developed as a basemap for OpenStreetMap projects in Berlin-Neukölln, but can now be generated for other places as well.

The appeal of the style, which is aesthetically inspired by architectural plans, lies in its detailed depiction of urban environments. It emphasises carriageway surfaces, street furniture, buildings, land-use detail, and parked cars in the street space. Where these features are to be shown for a place, they often first need to be mapped in OpenStreetMap — which can be a labour-intensive process.

Technically, the style combines a QGIS project (with the layer styling) and an involved data pipeline based on osm2pgsql and SQL post-processing that prepares geometries and attributes for rendering.
