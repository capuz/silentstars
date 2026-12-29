---
repo: "shaise/FreeCAD_SheetMetal"
name: "FreeCAD_SheetMetal"
description: "A simple sheet metal workbench for FreeCAD"
readmeQualityOk: true
url: "https://github.com/shaise/FreeCAD_SheetMetal"
homepage: "http://theseger.com/projects/2015/06/sheet-metal-addon-for-freecad/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["freecad", "sheetmetal", "workbench", "addon"]
stars: 368
forks: 104
openIssues: 120
closedIssues: 213
watchers: 13
contributors: 48
recentReleases: 0
createdAt: "2015-06-12T13:56:26Z"
lastCommitAt: "2026-12-29T08:04:11Z"
lastReleaseAt: "2018-09-16T04:24:45Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "community_hub"]
healthScore: 87
undervaluedScore: 34
maintainers: ["shaise", "Blendware", "RRhino8687"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d85c8f9451ae2f66b7b77fafd3a343f04a7f468771b96d97e4ead8ec396ae59/shaise/FreeCAD_SheetMetal"
discussionCount: 21
---

# FreeCAD SheetMetal Workbench

A simple sheet metal tools workbench for FreeCAD



### Tutorial by Joko Engineering:


#### Developers:
* Folding tools:  
  > [@shaise](https://github.com/shaise) Shai Seger  
  > [@jaisekjames](https://github.com/jaisekjames)  
  > [@ceremcem](https://github.com/ceremcem) Cerem Cem ASLAN  
  > ([@JMG1](https://github.com/JMG1)) Based and inspired by Javier Martínez's code
* Unfolding tool:  
  > Copyright 2014 by Ulrich Brammer <ulrich1a[at]users.sourceforge.net> AKA [@ulrich1a](https://github.com/ulrich1a)

# Wiki
[SheetMetal Wiki at FreeCad](https://wiki.freecad.org/SheetMetal_Workbench)

# Terminology 
## Sheetmetal Workbench definitions
  
  
## Physical material definitions
  
  
# Test case 

As a simple test case, consider the following example: 

* Inputs: 
    - Thickness: 2mm  
    - K-factor: 0.38 (ANSI)  
    - Leg length: 48.12mm  
    - Inner effective radius: 1.64mm  
    - Flange length: 51.76mm  
* Output:  
    - End to mold-line distance: 50mm  

You can find a simple calculator in [`tools/calc-unfold.py`](https://github.com/shaise/FreeCAD_SheetMetal/blob/HEAD/tools/calc-unfold.py).
