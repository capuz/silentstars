---
repo: "mvanderkamp/canvas-sequencer"
name: "canvas-sequencer"
description: "Store, serialize, parse, and execute sequences of canvas context instructions."
readmeQualityOk: true
url: "https://github.com/mvanderkamp/canvas-sequencer"
homepage: "https://mvanderkamp.github.io/canvas-sequencer/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["canvas"]
stars: 8
forks: 1
openIssues: 5
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2018-08-09T19:31:22Z"
lastCommitAt: "2026-12-28T16:13:16Z"
lastReleaseAt: "2026-11-23T03:01:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 48
maintainers: ["mvanderkamp", "dependabot[bot]", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e530209508344dfce96b8bef4d27eb508d8f7c38e0120b604585c8ae9844749/mvanderkamp/canvas-sequencer"
---

# canvas-sequencer

Store, serialize, parse, and execute series of canvas context instructions!

## Contents

* [Why](#why)
* [Installation](#installation)
* [Importing](#importing)
* [CanvasSequence API](#canvassequence-api)
* [CanvasBlueprint](#canvasblueprint-api)
* [Supported instructions](#supported-instructions)
* [Limitations](#limitations)
* [Resources](#resources)

## Why

Normally, if you have a sequence of canvas instructions, you might predefine
them in a function which will be distributed in a script file to all your
clients.

Suppose, however, that you wish to be able to dynamically define instructions
from the server, and have those instructions executed on the canvas contexts of
your clients. One option would be to wrap the instructions up in a string on the
server, distribute the string, then have the clients call `eval()` on the
string.  This is error-prone and risky however, and exposes you to all the
incumbent problems of the `eval()` function.
