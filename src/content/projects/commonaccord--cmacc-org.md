---
repo: "CommonAccord/Cmacc-Org"
name: "Cmacc-Org"
description: "The full CommonAccord.org website, including many of the sub repos."
readmeQualityOk: true
url: "https://github.com/CommonAccord/Cmacc-Org"
homepage: "http://commonaccord.org"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [56, 30]
stars: 50
forks: 29
openIssues: 13
closedIssues: 3
watchers: 24
contributors: 15
recentReleases: 0
createdAt: "2015-09-22T12:06:38Z"
lastCommitAt: "2026-12-15T23:40:34Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 76
undervaluedScore: 49
maintainers: ["HazardJ", "besionisrael", "monkeywidget"]
openGraphImageUrl: "https://opengraph.githubassets.com/b892154c51680ea51b6fd976460d5e2e758d769a1b89e2808f59b8931ff683db/CommonAccord/Cmacc-Org"
---

# CommonAccord Library and Parser 

This is the repo used as the source for commonaccord.org (and www.commonaccord.org) website. Web presentation is deployed via Heroku.  The presentation get hits by bots, and sometimes it gets knocked out.  Let us know by a message to CommonAccord@gmail.com.

## License

Written in 2014 by Primavera De Filippi. This software is dedicated to the public domain worldwide under the CC0 Public Domain Dedication. This software is distributed without any warranty.

## Function

PHP front end which uses the doc.php file (https://github.com/CommonAccord/Cmacc-Org/blob/master/vendor/cmacc-app/view/doc.php) file to run a perl script which runs on legal source documents stored on the file server and stored in this github repo (https://github.com/fractastical/Cmacc-Org/tree/patch-1/Doc/G)

## Parser

This Perl script (https://github.com/CommonAccord/Cmacc-Org/blob/master/vendor/cmacc-app/parser.pl) parses and expands fields in documents stored locally and remotely. It is part of the CommonAccord project, which aims to bring the world to agreement through codified legal documents.
