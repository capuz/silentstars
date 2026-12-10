---
repo: "jrenken/qgis-PosiView"
name: "qgis-PosiView"
description: "Python plugin for QGis to track multiple vehicles or movable objects"
readmeQualityOk: true
url: "https://github.com/jrenken/qgis-PosiView"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 22
forks: 11
openIssues: 2
closedIssues: 3
watchers: 8
contributors: 6
recentReleases: 0
createdAt: "2015-06-25T15:20:01Z"
lastCommitAt: "2026-12-10T15:50:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 74
undervaluedScore: 47
maintainers: ["jrenken"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d4f2770b1a3571904c26c7d6129bb5ed3431c0aba2c5827e4532868a11266d6/jrenken/qgis-PosiView"
---

# PosiView Plugin

PosiView is a plugin that allows you to track multiple vehicles and objects.

## Features

The plugin processes position and orientation data, typically provided in NMEA-0183 format by devices such as GPS, USBL systems, or other sensors, and displays the object as scaled symbol on the canvas. The connection to these devices is established via data providers, which link to network sockets (UDP/TCP) or serial interfaces.

Additionally the positions are displayed in several docked windows.

The main intention of this plugin is to turn QGIS into navigation software
for underwater equipment.

## Installation

#### via git

* Clone the repository
* Execute "make deploy"

To do this, the PyQt6 development tools must be installed. 

#### via repo server

* Go to plugin manager and install **PosiView**

## Quickstart

* Enable plugin
* Open configuration dialog
* Create one or more dataprovider and select a suitable parser
* Create one or more mobiles/vehicles and assign the corresponding dataprovider
* Start tracking
* In the guidance dock select the vehicles to see distance and bearing
