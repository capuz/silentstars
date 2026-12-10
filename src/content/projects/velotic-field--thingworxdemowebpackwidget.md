---
repo: "Velotic-Field/ThingworxDemoWebpackWidget"
name: "ThingworxDemoWebpackWidget"
description: "A starter kit for creating ThingWorx widgets modern front-end technologies like TypeScript and Webpack"
readmeQualityOk: true
url: "https://github.com/Velotic-Field/ThingworxDemoWebpackWidget"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [78, 21]
topics: ["typescript", "webpack", "development", "thingworx-warehouse", "thingworx-widget"]
stars: 13
forks: 11
openIssues: 1
closedIssues: 7
watchers: 7
contributors: 7
recentReleases: 0
createdAt: "2018-09-12T13:00:44Z"
lastCommitAt: "2026-12-10T18:46:52Z"
lastReleaseAt: "2023-11-30T03:31:18Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 81
undervaluedScore: 44
maintainers: ["abalousek"]
openGraphImageUrl: "https://opengraph.githubassets.com/05515de27ae49e07b4aa1817ca416d402cc91540f995d43228eb78966673423f/Velotic-Field/ThingworxDemoWebpackWidget"
---

# Starter kit of a ThingWorx widget using Webpack and TypeScript

This repository contains an example that can act as a starter kit for building widget using modern web development techniques like [Webpack](https://webpack.js.org/) and [TypeScript](https://www.typescriptlang.org/) and [babel](https://babeljs.io/).

## Why use it

There are many advantages to this, and here's some of them:

### Webpack advantages

* Because of *dynamic imports and require calls*, webpack can load javascript files and other resources only they are needed. So, if you are using a very big external library, this library is only loaded if the widget is used in a mashup, rather than being always loaded in the `CombinedExtensions.js` files.
* *Better resource management*: You can load a resource (like images, xml files, css) only if it's used in the widget, and you'll no longer have to care about where to put it and how to package it. Also, the webpack loader will inline small files for better network performance.
* *Automatic dependency management*: Webpack can be very easily integrated with the `npm` repositories, so this brings automatic dependency management.
