---
repo: "Samuel-DEVULDER/PictOric"
name: "PictOric"
description: "Image conversion tool for the Oric machine."
readmeQualityOk: true
url: "https://github.com/Samuel-DEVULDER/PictOric"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2020-05-08T18:59:54Z"
lastCommitAt: "2026-12-29T11:59:00Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 36
maintainers: ["Samuel-DEVULDER"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac2b39a6a0637167be1c81ae2d26aad8d82adf5b9e8dfcaa50fe523d11afbcc0/Samuel-DEVULDER/PictOric"
---

# PictOric
Image conversion tool for the [Oric](https://en.wikipedia.org/wiki/Oric) machines.

## Features
* Powerful image conversion algorithm adapted to [Oric's gfx constraints](http://osdk.org/index.php?page=articles&ref=ART9).
* [Victor Ostromoukhov](http://www-perso.iro.umontreal.ca/~ostrom/varcoeffED/SIGGRAPH01_varcoeffED.pdf)'s error-diffusion coefficients.
* Works as GrafX2 external script.
* Works in command-line:
	* basically accepts 24bits uncompressed BMP natively as input,
	* but can use Image-magick's `convert` tool to support any other types of images.
* TAP file is created next to the input image.
* Optionally:
	* Saves a BMP preview of the converted file next to the TAP file (*on* by default, see code).
	* Adds a basic loader in the TAP file (*on* by default, see code).\
	  You just then need to type `CLOAD ""` to load and display the picture on the machine.
	* Starts an emulator on the generated TAP file when the conversion finishes (*off* by default, see code).

## Installation

Just copy [PictOric.lua](https://github.com/Samuel-DEVULDER/PictOric/blob/HEAD/PictOric.lua) wherever you want (possibly inside the share/grafx2/scripts folder).
