---
repo: "piScope/piScope"
name: "piScope"
description: "A workbench for data analysis and modeling"
readmeQualityOk: true
url: "https://github.com/piScope/piScope"
homepage: "https://piscope.psfc.mit.edu"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["wxpython", "matplotlib", "visualization", "opengl"]
stars: 25
forks: 8
openIssues: 11
closedIssues: 17
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2017-02-07T20:50:24Z"
lastCommitAt: "2026-12-18T05:43:50Z"
lastReleaseAt: "2023-08-11T18:53:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 54
maintainers: ["sshiraiwa"]
openGraphImageUrl: "https://opengraph.githubassets.com/16c1fd64fa9d5014d2ce086ca895c15846d56aef1361cc6aea35c9f66c68b2e7/piScope/piScope"
---

## &pi;Scope
&pi;Scope is a Python-based workbench for data analysis and modeling.

Goals of piScope include:
* Data browsing (scope) application for MDSplus data system (www.mdsplus.org)
* Lego blocks for gluing up large simulation codes using Python
* User frontend platform for Petra-M (MFEM based finite element simulation).

For the above purposes, &pi;Scope is equipped with:
* a data analysis environment (= Python shell, editor, data structure browser, and Matplotlib figure)
* various GUI components to work with matplotlib-based figures, which allow users to:
 * save/load a figure as a figure file.
 * edit artists using GUI palette for plot, contour, image, triplots and so on.
 * change panel layout via an interactive layout editor.
 * cut/paste of plot, axes, or an entire page.
 * export data from plot to Python shell with one click.
 * interactively annotate figure using text, arrow, lines, etc.
 * draw 3D (OpenGL) in a Matplotlib canvas.

&pi;Scope is also used for Petra-M finite element analysis platform built on MFEM.

### Install

```
 pip install piScope

 or

 git clone git@github.com:piScope/piScope.git; cd piScope
 pip install .
```
