---
repo: "Learnosity/learnosity-demos"
name: "learnosity-demos"
description: "Jumpstart your integration of the Learnosity APIs into your learning platform."
readmeQualityOk: true
url: "https://github.com/Learnosity/learnosity-demos"
homepage: "https://demos.learnosity.com"
language: "PHP"
languages: ["PHP"]
languagePcts: [82]
topics: ["demos", "learnosity"]
stars: 31
forks: 39
openIssues: 1
closedIssues: 2
watchers: 63
contributors: 79
recentReleases: 0
createdAt: "2013-09-09T22:08:09Z"
lastCommitAt: "2026-12-01T23:52:43Z"
lastReleaseAt: "2015-02-19T09:14:25Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 84
undervaluedScore: 53
maintainers: ["kuleena-binoy-lrn", "hbalseiro", "kent-nguyen-lrn"]
openGraphImageUrl: "https://opengraph.githubassets.com/2abddc01325b430608965d7ba073ddabca5a3984819720004f42514adb3ea361/Learnosity/learnosity-demos"
---

# Learnosity API Demos

Jumpstart your integration of the Learnosity APIs into your learning platform.

## Overview

This repository has been designed to allow users to quickly view and interact with some of the core Learnosity APIs.

Each page shows a basic integration to a specific Learnosity API which you can utilize and learn from.

### Requirements

* PHP 8.1+
* You must be connected to the Internet to use this site

## Getting Started

The following shows you how to get the code in this repository up and running as
a stand-alone site.

First, get the code with

    git clone https://github.com/Learnosity/learnosity-demos.git

Note: To simplify the next steps, you'll need the `make` utility (usually available
in the development tools of your platform). If this option is not available to
you, see the next two sections, which show you how to start the demos site
manually.

The simple `Makefile` included with this project allows you to start one or the other
modes, by running either of the following commands from the `learnosity-demos` directory that was just created.

    make run-php  # See “Using PHP's native server” below to see what this does
