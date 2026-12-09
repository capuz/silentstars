---
repo: "open-geocode-rs/open-geocode"
name: "open-geocode"
description: "Fast, lightweight, self-hosted geocoding engine in pure Rust."
readmeQualityOk: true
url: "https://github.com/open-geocode-rs/open-geocode"
homepage: "https://opengeocode.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["address-search", "forward-geocoding", "geo", "geocoder", "geocoding", "georust", "gis", "mmap", "openstreetmap", "osm-pbf"]
stars: 116
forks: 20
openIssues: 36
closedIssues: 48
watchers: 1
contributors: 6
recentReleases: 9
createdAt: "2026-05-14T20:44:24Z"
lastCommitAt: "2026-12-09T17:12:03Z"
lastReleaseAt: "2026-12-07T20:04:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 37
maintainers: ["abhigyaan-jha", "dependabot[bot]", "trin4ik"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1239171679/03287017-b556-4e16-9ee5-de0fa2f47b74"
---

`open-geocode` is a self-hosted address geocoding engine built entirely on open data (OpenStreetMap and OpenAddresses).
Forward, autocomplete, reverse and batch geocoding, served from one file.

Country-scale indexes build in minutes and serve 6× the forward and over 20× the reverse queries per second of Photon and Pelias, on a quarter of the memory.
og is an alternative to commercial API quotas and to the days-long builds of Pelias and Nominatim, whether for a single region or for global geocoding.

**Features**

- **Parser:** semi-Markov CRF trained during the Pack build from sampled map records and bundled, labelled queries for its countries. The completed Pack embeds the parser weights.
- **Search:** Tantivy index and FST dictionaries, with Levenshtein-automata typo tolerance and Unicode transliteration across scripts. Free-form or structured input.
- **Reverse:** Hilbert-packed R-trees and point-in-polygon on real admin boundaries, returning the nearest address with its full locality, region and country.
- **Results:** calibrated confidence, plus a rooftop, interpolated or street-level accuracy tier.
