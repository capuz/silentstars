---
repo: "geodynamics/hc"
name: "hc"
description: "HC is a global mantle circulation solver following Hager & O'Connell (1981) which can compute velocities, tractions, and geoid for simple density distributions and plate velocities."
readmeQualityOk: true
url: "https://github.com/geodynamics/hc"
language: "C"
languages: ["C"]
languagePcts: [71]
stars: 17
forks: 8
openIssues: 0
closedIssues: 3
watchers: 11
contributors: 5
recentReleases: 1
createdAt: "2013-10-10T20:39:52Z"
lastCommitAt: "2026-12-11T19:55:32Z"
lastReleaseAt: "2026-11-02T14:44:26Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 58
maintainers: ["thwbecker"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd727fd5d1fca263a19f12760f5752ba26240d57ad2a999903d5ccf1d17ba8f8/geodynamics/hc"
---

# HC: a global mantle circulation solver

Version 1.2, December 2026

Thorsten Becker, thwbecker@post.harvard.edu, https://twb.ig.utexas.edu/

HC is a global mantle circulation solver following Hager & O'Connell
(1981) which can compute velocities, tractions, and the geoid for
arbitrary density distributions and purely radial viscosity
variations.

HC can be used for forward computations of mantle flow, i.e. the
velocities, tractions, and geoid due to given density anomalies, with
free slip, no slip, or prescribed plate velocities at the surface
(`hc`, as also used by the graphical user interface SEATREE). It can
also be used for the inverse computation of plate velocities from the
balance of the torques that mantle flow exerts on rigid plates, which
can then be compared with observed plate motions (`hc -plates`, see
[Plate motions](#plate-motions)). `hc_visc_scan` implements one way
of using the code for parameter space exploration: it scans layered
viscosity structures in terms of their predictions of the geoid. The
example scripts in the main directory (see [Examples](#examples)) show
how to compute and plot mantle flow, the geoid, plate motions, and
response kernels.
