---
repo: "joelbenway/lob"
name: "lob"
description: "Easy-to-use, accurate, and fast ballistics engine that runs anywhere."
readmeQualityOk: true
url: "https://github.com/joelbenway/lob"
homepage: "https://joelbenway.github.io/lob"
language: "C++"
languages: ["C++"]
languagePcts: [66]
topics: ["ballistics", "3dof", "ballistic-calculator", "ballistic-solver", "point-mass", "exterior-ballistics", "firing-solution", "4dof"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2024-12-20T03:06:43Z"
lastCommitAt: "2026-12-17T04:30:40Z"
lastReleaseAt: "2026-12-15T03:05:38Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 77
maintainers: ["joelbenway"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c96aceb5f12aff9308c67f2a5fb6dd83a93631c5568d34c7ecf1356dd50b1e4/joelbenway/lob"
---

# lob
This is lob, an easy-to-use, accurate, and fast ballistics engine that runs anywhere. Written in industrial-strength C++.

## Features
Building a world-class ballistics app? Lob's got the math covered. :mage_man:

The following can be accounted for in lob's solutions:
 * **Aerodynamic drag**
   * Standard drag curves (G1, G2, G5, G6, G7, G8)
   * Tailored drag curves via stepped BC/velocity bands :zap:
   * Custom user-provided drag curves and empirical radar tables :sparkles:
   * High-performance drag curves evaluated via cubic Hermite splines :brain:
   * Extended Long Range (ELR) atmospheric density and temperature lapse mid-flight :exploding_head:
 * **Gravity & Planetary mechanics** :earth_americas:
   * Point-mass gravitational acceleration
   * Full Coriolis effect (latitude and firing azimuth) :globe_with_meridians:
 * **Wind & Atmospheric boundary layer** :flags:
   * Multi-point down-range wind profiles (varying wind by altitude and range)
   * Power-law atmospheric boundary layer wind shear scaling with height
 * **Atmospheric conditions** :partly_sunny:
   * Altitude, station pressure, temperature, and relative humidity :mountain_snow: :thermometer:
   *…
