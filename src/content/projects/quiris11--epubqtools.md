---
repo: "quiris11/epubQTools"
name: "epubQTools"
description: "Tools for checking, correcting and hyphenating epub files"
readmeQualityOk: true
url: "https://github.com/quiris11/epubQTools"
homepage: "https://epubqtools.blaut.biz"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 26
forks: 7
openIssues: 0
closedIssues: 1
watchers: 7
contributors: 4
recentReleases: 1
createdAt: "2014-01-22T16:20:50Z"
lastCommitAt: "2026-12-19T09:27:14Z"
lastReleaseAt: "2026-09-20T12:19:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 67
maintainers: ["quiris11"]
openGraphImageUrl: "https://opengraph.githubassets.com/16fe8e8ab9a9bc03a563b3d6831fbcb4a80bc2357b19d9c212f3cffd208d7ef2/quiris11/epubQTools"
---

epubQTools [](https://github.com/quiris11/epubqtools/releases/latest)
==========

epubQTools fixes EPUB e-books so that they read well, especially on Kindle
readers (Send to Kindle).

## What it does
* fixes errors which spoil reading: broken styles, covers, links, empty titles,
  the table of contents, spaces in the names of files inside the book (changes
  them to `_`, because some readers do not open such files)
* makes notes open in a pop-up window on Kindle
* hyphenates words in the language of the book (see below)
* adds approximate page numbers to books which have none
* in Polish books does not leave single letters (e.g. "w", "i", "z") at the end
  of a line - they go with the next word; in letter-spaced text (e.g.
  "t o   j e s t") the words do not run together
* removes texts and pages added by some shops (hidden texts, fundraising and
  support pages, runs of invisible characters which older Kindles show as
  boxes)
* makes embedded fonts readable for readers (decrypts obfuscated fonts)

The original book is not changed: the fixed book is a new file (in calibre a new
version of the book, with the original kept).
