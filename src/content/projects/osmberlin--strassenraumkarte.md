---
repo: "osmberlin/strassenraumkarte"
name: "strassenraumkarte"
description: "Map style and processing pipeline for the Straßenraumkarte, a detailed urban street space map"
readmeQualityOk: true
url: "https://github.com/osmberlin/strassenraumkarte"
homepage: "https://strassenraumkarte.osm-berlin.org"
language: "PLpgSQL"
languages: ["PLpgSQL", "Python"]
languagePcts: [54, 21]
topics: ["openstreetma", "osm"]
stars: 16
forks: 4
openIssues: 4
closedIssues: 0
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-08-01T10:06:35Z"
lastCommitAt: "2026-12-22T20:21:16Z"
status: "thriving"
tags: []
healthScore: 61
undervaluedScore: 26
maintainers: ["SupaplexOSM", "ohrie", "konradvoelkel"]
openGraphImageUrl: "https://opengraph.githubassets.com/fed66d1a274d3f736081a040e422162bc09a4c5ee252cfc607e1dc54a4764b3f/osmberlin/strassenraumkarte"
---

# Straßenraumkarte (Street Space Map)

The *Straßenraumkarte* is a map style with a particular focus on the spatial organisation of urban and street space — especially carriageways and objects in the public realm, as well as urban land use. It was developed as a basemap for OpenStreetMap projects in Berlin-Neukölln, but can now be generated for other places as well.

The appeal of the style, which is aesthetically inspired by architectural plans, lies in its detailed depiction of urban environments. It emphasises carriageway surfaces, street furniture, buildings, land-use detail, and parked cars in the street space. Where these features are to be shown for a place, they often first need to be mapped in OpenStreetMap — which can be a labour-intensive process.

Technically, the style combines a QGIS project (with the layer styling) and an involved data pipeline based on osm2pgsql and SQL post-processing that prepares geometries and attributes for rendering.
