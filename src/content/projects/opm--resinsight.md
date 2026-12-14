---
repo: "OPM/ResInsight"
name: "ResInsight"
description: "3D viewer and post processing of reservoir models"
readmeQualityOk: true
url: "https://github.com/OPM/ResInsight"
homepage: "http://resinsight.org/"
language: "C++"
languages: ["C++"]
languagePcts: [87]
topics: ["visualization", "octave", "reservoir-modeling", "eclipse", "cross-platform", "opengl", "c-plus-plus", "geomechanics", "python", "seismic"]
stars: 224
forks: 108
openIssues: 811
closedIssues: 8408
watchers: 32
contributors: 49
recentReleases: 0
createdAt: "2012-05-15T13:08:52Z"
lastCommitAt: "2026-12-14T09:51:35Z"
lastReleaseAt: "2015-11-09T13:04:23Z"
status: "thriving"
tags: ["legacy_hero", "community_hub"]
healthScore: 98
undervaluedScore: 44
maintainers: ["kriben", "magnesj", "jonjenssen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/4335832/59d22d72-a46a-4d4c-84c6-59699595a447"
discussionCount: 25
---

# ResInsight

ResInsight is an open source, cross-platform 3D visualization and post-processing tool for reservoir models and simulations.

## Key Features

- **3D Visualization**: Grid properties, faults, LGRs, intersections, contour maps and cell filters, using multi-core CPUs for responsive operation
- **Ensembles**: Grid and summary ensembles with statistics, contour maps and correlation analysis
- **Plotting**: Summary, well log, RFT, PLT, well allocation, flow characteristics, cross plots and histograms
- **Wells and Completions**: Well paths, perforations, fishbones, valves and fractures, with export of completion data (COMPDAT, WELSEGS, COMPSEGS)
- **Geomechanics**: Abaqus results with derived stress and strain quantities
- **Seismic**: Seismic volumes displayed together with grids and wells
- **Model Export**: Sector models and grid properties in simulator input format, surfaces as IRAP and TSurf
- **Python API**: The `rips` package drives ResInsight and exchanges data through gRPC
- **GNU Octave**: Result manipulation and computations with two-way data exchange
- **Cloud Data**: Well paths and well logs from OSDU, and grid properties from Sumo
