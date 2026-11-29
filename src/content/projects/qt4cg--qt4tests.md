---
repo: "qt4cg/qt4tests"
name: "qt4tests"
description: "QT4 tests"
readmeQualityOk: true
url: "https://github.com/qt4cg/qt4tests"
homepage: "https://qt4cg.org/"
language: "HTML"
languages: ["HTML"]
languagePcts: [76]
topics: ["xpath", "xquery", "xslt"]
stars: 7
forks: 13
openIssues: 11
closedIssues: 79
watchers: 8
contributors: 30
recentReleases: 0
createdAt: "2020-11-28T15:16:18Z"
lastCommitAt: "2026-11-29T12:17:36Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 84
maintainers: ["michaelhkay", "ChristianGruen", "ndw"]
openGraphImageUrl: "https://opengraph.githubassets.com/738b153a563d1367d390027f211c1d5bee480c1fc85e61a945493903b2224c98/qt4cg/qt4tests"
---

# qt4tests

This repository contains around 40,000 tests for XPath and XQuery, developed originally by the 
W3C XQuery and XSLT Working Groups, and subsequently expanded by members of the QT4CG W3C 
Community Group, and by individual contributors.

This started as a fork of the qt3tests repository published by W3C. The original tests have
been retained in their entirety, changing only when the results are no longer valid, and
many new tests have been added for new features proposed for the 4.0 versions of the
specifications. Efforts are made from time to time to pull new QT3 tests across into 
this repository when gaps are found in the test coverage.

The tests cover both XPath and XQuery.

There is metadata with each test to indicate its dependencies (which language versions and optional language 
features it requires), and its required environment (resources such as source XML files).

The metadata defines the expected results of each test, as a set of one or more assertions.

The test suite does not include test drivers for particular XQuery implementations.

Further information about the test suite is available in various documents in the "guide" directory.
