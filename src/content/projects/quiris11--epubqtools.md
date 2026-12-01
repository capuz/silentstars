---
repo: "quiris11/epubQTools"
name: "epubQTools"
description: "Tools for checking, correcting and hyphenating epub files"
readmeQualityOk: true
url: "https://github.com/quiris11/epubQTools"
homepage: "https://blog.blaut.biz"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 24
forks: 7
openIssues: 0
closedIssues: 1
watchers: 7
contributors: 4
recentReleases: 1
createdAt: "2014-01-22T16:20:50Z"
lastCommitAt: "2026-12-01T21:47:41Z"
lastReleaseAt: "2026-09-20T12:19:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 68
maintainers: ["quiris11"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7c8a91da471ab92fc31bc8498ded46ddd00e27681873cb0686bf70256c0e806/quiris11/epubQTools"
---

epubQTools [](https://github.com/quiris11/epubqtools/releases/latest)
==========

epubQTools fixes EPUB e-books so that they read well, especially on Kindle
readers (Send to Kindle).

## What it does
* fixes errors which spoil reading: broken styles, covers, links, empty titles,
  the table of contents
* makes notes open in a pop-up window on Kindle
* hyphenates words in the language of the book (see below)
* adds approximate page numbers to books which have none
* in Polish books does not leave single letters (e.g. "w", "i", "z") at the end
  of a line - they go with the next word; in letter-spaced text (e.g.
  "t o   j e s t") the words do not run together
* removes texts and pages added by some shops (hidden texts, fundraising and
  support pages)
* makes embedded fonts readable for readers (decrypts obfuscated fonts)

The original book is not changed: the fixed book is a new file (in calibre a new
version of the book, with the original kept).

You can use it in two ways:
* **calibre plugin** - the easiest: select books in calibre and click a button.
* **command line (terminal)** - the same fixing, plus checking books, renaming
  files and preparing them for Send to Kindle.
