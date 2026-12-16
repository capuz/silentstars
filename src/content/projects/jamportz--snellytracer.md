---
repo: "jamportz/snellytracer"
name: "snellytracer"
description: "Ray dispersion visualization in WebGL"
readmeQualityOk: true
url: "https://github.com/jamportz/snellytracer"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
stars: 90
forks: 5
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2015-12-14T23:49:48Z"
lastCommitAt: "2026-12-16T02:08:16Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 21
maintainers: ["jamportz"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e0b54c0ca15ca1784ec3f6576ffcc70cc5b66174663db346002c3e7d0c94ddb/jamportz/snellytracer"
---

# Snelly

[Snelly](http://snelly.net) is a webGL [dispersion](https://en.wikipedia.org/wiki/Dispersion_(optics)) visualization (inspired by [Tantalum](https://benedikt-bitterli.me/tantalum/)). 

A large number of light rays are cast into a transparent object from a laser, and drawn to the framebuffer. The resulting normalized image converges to a visualization (actually a volume rendering) of the "fluence" (i.e. energy density) of the light in the scene. 

  - Scenes are specified by a signed distance field, where regions with negative signed distance lie in the interior of the refracting material, assumed homogeneous. Thanks to [Shadertoy](https://www.shadertoy.com/) it is easy to create lots of interesting scenes this way.
	
  - A number of physically correct dielectric models are provided, obtained from [refractiveindex.info](http://refractiveindex.info/)
	
  - The emitter is a laser pointer with adjustable radius and spread. The emitted light spectrum is specifiable as either a flat band, a monochromatic line, or blackbody radiation at a specified temperature.

Controls
========
