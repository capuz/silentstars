---
repo: "Velotic-Field/MonacoEditorTWX"
name: "MonacoEditorTWX"
description: "Replace the default script editor in thingworx with the one from Visual Studio Code"
readmeQualityOk: true
url: "https://github.com/Velotic-Field/MonacoEditorTWX"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [73, 26]
topics: ["monaco-editor", "thingworx-extension", "thingworx-warehouse", "thingworx-editor"]
stars: 36
forks: 12
openIssues: 4
closedIssues: 21
watchers: 9
contributors: 7
recentReleases: 0
createdAt: "2019-03-12T11:42:10Z"
lastCommitAt: "2026-12-10T18:44:54Z"
lastReleaseAt: "2020-09-26T22:24:14Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 56
undervaluedScore: 31
maintainers: ["stefan-lacatus", "semantic-release-bot", "abalousek"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1c6e2305eb3c41cb30070770a41ac134f94abbff6908c0ddb1fb71156860f21/Velotic-Field/MonacoEditorTWX"
---

# ThingWorx Monaco Code Editor

The purpose of this project is to globally replace the script editor in ThingWorx Composer with a better one, offering a similar editing experience to [Visual Studio Code](https://code.visualstudio.com/) offering modern developer friendly tools like multiple cursors, autocompletion for ThingWorx entities, as well as the possibility to write ThingWorx services in TypeScript.

This project offers compatibility with both the **Old Composer** and the **New Composer** (starting with 8.4). Please refer to the installation guide for more information. A mashup builder widget is also available to display code in a mashup runtime.

## Installation

Setting up Monaco Editor for ThingWorx requires creating a browser user script that will "inject" the editor into all ThingWorx Composer environments. **This installation option requires no extension import into the ThingWorx server**, and will always use the latest version of the editor.
