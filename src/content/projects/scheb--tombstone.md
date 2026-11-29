---
repo: "scheb/tombstone"
name: "tombstone"
description: "Dead code detection with tombstones for PHP 🪦🧟"
readmeQualityOk: true
url: "https://github.com/scheb/tombstone"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["tombstones", "dead-code-removal", "static-code-analysis", "dynamic-code-analysis"]
stars: 287
forks: 22
openIssues: 4
closedIssues: 17
watchers: 10
contributors: 15
recentReleases: 0
createdAt: "2015-08-10T19:47:24Z"
lastCommitAt: "2026-11-29T12:18:34Z"
lastReleaseAt: "2018-12-06T22:18:33Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 71
undervaluedScore: 21
maintainers: ["scheb"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/40502636/28548580-b4f0-11ea-8ee9-b8200b152c83"
fundingLinks: ["GITHUB:https://github.com/scheb"]
---

scheb/tombstone
===============

Implements the concept of **tombstones for dead code detection in PHP**.

The library provides you with a toolbox to place, track and evaluate tombstones in your code.

What are Tombstones?
--------------------

To get the basic idea, watch David Schnepper's 5 minute talk from Velocity Santa Clara 2014.

When you want to identify and clean-up dead code in a project, static code analysis tools are the weapon of choice. But
these tools have some limitations, especially in a dynamic language like PHP:

- They can only tell you, if a piece of code is referenced, not if it's actually used
- They cannot resolve dynamic or generated call paths

Tombstones provide a way to track if a piece of code is actually invoked. **They are executable markers in your code**,
that you can place where you suspect dead code. Then, you collect tombstone invocations on production. After a while,
the logs will tell you, which tombstones are dead and which ones aren't (the so called "vampires").

Installation
------------

The library consists of multiple components, that need to be installed and configured independently:
