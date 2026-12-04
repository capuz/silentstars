---
repo: "cfinke/LEGO.scad"
name: "LEGO.scad"
description: "An OpenSCAD LEGO-compatible brick generator."
readmeQualityOk: true
url: "https://github.com/cfinke/LEGO.scad"
language: "OpenSCAD"
languages: ["OpenSCAD"]
languagePcts: [99]
stars: 399
forks: 103
openIssues: 9
closedIssues: 17
watchers: 22
contributors: 14
recentReleases: 0
createdAt: "2016-07-18T19:44:36Z"
lastCommitAt: "2026-12-04T20:31:14Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 65
undervaluedScore: 19
maintainers: ["cfinke"]
openGraphImageUrl: "https://opengraph.githubassets.com/defd3df10966bcccf9ff45822fa56d3811b72816cf096c9bddeb920d56ff1372/cfinke/LEGO.scad"
---

# LEGO.scad

An OpenSCAD LEGO-compatible brick generator. You can play with an interactive part builder here: [https://finke-lego.space.fast/](https://finke-lego.space.fast/)

This parametric brick takes the popular work of http://www.thingiverse.com/thing:5699 a couple steps further, adding easy Customizer support and support for generating wings, smooth-topped tiles, DUPLO-style bricks, sloped bricks, Technic-style holes, and more.

Depending on the resolution of your printer, you may not be able to print pieces that fit exactly with standard LEGO bricks. If you do print any of these bricks, I'd be interested to know whether they fits together with other bricks, especially if you have an SLS or SLA printer.

These bricks are not strictly identical to LEGO bricks, but they should be compatible in most every way.

See http://www.chrisfinke.com/2015/01/27/3d-printed-lego-compatible-bricks/ for more details.

## Usage

The library exposes one module: `block()`.
