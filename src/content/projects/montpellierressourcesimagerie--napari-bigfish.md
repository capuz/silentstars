---
repo: "MontpellierRessourcesImagerie/napari-bigfish"
name: "napari-bigfish"
description: "A napari-plugin providing an alternative GUI for Big-FISH. Big-FISH is a python package for the analysis of smFISH images"
readmeQualityOk: true
url: "https://github.com/MontpellierRessourcesImagerie/napari-bigfish"
homepage: "https://montpellierressourcesimagerie.github.io/napari-bigfish/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2023-02-25T23:18:46Z"
lastCommitAt: "2026-12-15T16:57:54Z"
lastReleaseAt: "2025-07-23T09:33:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 32
maintainers: ["volker-baecker"]
openGraphImageUrl: "https://opengraph.githubassets.com/39431690bacf92f986eea144b295edc2048693298f272e8ce8ce6dae65eb32dd/MontpellierRessourcesImagerie/napari-bigfish"
---

# napari-bigfish

A napari-plugin providing an alternative GUI for [Big-FISH](https://github.com/fish-quant/big-fish). Big-FISH is a python package for the analysis of smFISH images.

The plugin provides a graphical user interface for some of the functionality in Big-FISH. Currently implemented are:

 * Gaussian-background subtraction
 * FISH-spot detection with 
	* Elimination of duplicates
	* Auto-detection of threshold
* Dense-region decomposition

The plugin further implements by itself:

* Counting of spots per cell, inside and outside of the nucleus
* Batch processing on a list of images

You can find the user and the api-documentation of napari-bigfish [here](https://montpellierressourcesimagerie.github.io/napari-bigfish/).
 

----------------------------------

This [napari] plugin was generated with [Cookiecutter] using [@napari]'s [cookiecutter-napari-plugin] template.

## Installation

You can install `napari-bigfish` via [pip]:

    pip install napari-bigfish

## Contributing

Contributions are very welcome. Tests can be run with [tox], please ensure
the coverage at least stays the same before you submit a pull request.
