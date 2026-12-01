---
repo: "JustusW/harparser"
name: "harparser"
description: "Python HAR Parser Library"
readmeQualityOk: true
url: "https://github.com/JustusW/harparser"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 17
forks: 8
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2014-11-15T01:51:21Z"
lastCommitAt: "2026-12-01T21:42:39Z"
lastReleaseAt: "2026-12-01T21:47:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 49
maintainers: ["JustusW", "SreenikethanI"]
openGraphImageUrl: "https://opengraph.githubassets.com/e563383ca090fa2b90398e540677d15a84882ab83ad07326f322e802b74b6446/JustusW/harparser"
---

harparser
=========

This is yet another python HAR Parser utility. However unlike its contemporaries it uses a recursive strategy in order to provide an abstract yet easy to understand and adapt handle on the HAR format in python.

Installation
============
Installation is straight forward:

    git clone https://github.com/JustusW/harparser.git
    cd harparser
    pip install .

or if you don't want the code locally:

    pip install git+https://github.com/JustusW/harparser.git

or

    pip install harparser

harparser needs Python 3.10 or newer and has no dependencies. It ships type hints (`py.typed`).

Usage
=====
If you just want to read and write HARs usage is simple:

    from harparser import HAR
    my_har = HAR.log()
    my_har.json(<JSON_STRING>)

This call is equivalent to:

    from harparser import HAR
    from json import loads
    my_har = HAR.log(loads(<JSON_STRING>)["log"])

Every HAR class is implementing collections.abc.MutableMapping thus can be cast to dict easily:

    dict(my_har)
    my_har.__dict__
