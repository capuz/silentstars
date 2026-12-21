---
repo: "FredsFactory/FreeCAD_AirPlaneDesign"
name: "FreeCAD_AirPlaneDesign"
description: "FreeCAD WorkBench Air Plane Design"
readmeQualityOk: true
url: "https://github.com/FredsFactory/FreeCAD_AirPlaneDesign"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["freecad", "freecad-workbench", "workbench", "naca-generator"]
stars: 120
forks: 23
openIssues: 3
closedIssues: 28
watchers: 11
contributors: 10
recentReleases: 5
createdAt: "2018-06-11T07:36:04Z"
lastCommitAt: "2026-12-21T19:46:58Z"
lastReleaseAt: "2026-12-21T12:59:51Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 97
undervaluedScore: 50
maintainers: ["FredsFactory"]
openGraphImageUrl: "https://opengraph.githubassets.com/009ec846d5bb3363804aa5c569537827419b82440c865bf8db3d7e05b42d0585/FredsFactory/FreeCAD_AirPlaneDesign"
---

# Airplane Design Workbench

The Airplane Design Workbench is an external [FreeCAD](https://www.freecad.org/) workbench for designing airplane components, including wings, ribs and nacelles.

> **Warning:** This workbench is experimental. Testers and feedback are welcome.

## Features

- Create planes, wings and wing panels, including elliptical wing planforms.
- Generate ribs from NACA 4- or 5-digit profiles or import `.dat` airfoils.
- Design wing structures with spars, combs and a wing key.
- Create hollow wing panels and cavity voids.
- Build nacelles and explore the included example documents.

## Requirements

- FreeCAD 26.0 or newer (tested on FreeCAD 26.3).
- Python's NumPy package (the CurvedShapes addon is no longer needed).
- The Plot workbench is optional and used for XFoil plotting. The bundled XFoil library is x86_64 only and is unavailable on Apple Silicon.

## Installation

1. In FreeCAD, open **Tools → Addon manager**.
2. Install **AirplaneDesign**. Install **Plot** as well if you need XFoil plotting.
3. Ensure NumPy is available to FreeCAD's Python environment, then restart FreeCAD and select **Airplane Design** from the workbench selector.
