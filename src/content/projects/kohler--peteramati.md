---
repo: "kohler/peteramati"
name: "peteramati"
description: "Collect and grade programming problem sets with git"
readmeQualityOk: true
url: "https://github.com/kohler/peteramati"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [67, 20]
stars: 12
forks: 5
openIssues: 7
closedIssues: 10
watchers: 6
contributors: 6
recentReleases: 0
createdAt: "2015-09-03T12:23:32Z"
lastCommitAt: "2026-12-17T22:54:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 84
undervaluedScore: 58
maintainers: ["kohler"]
openGraphImageUrl: "https://opengraph.githubassets.com/09819adea18cb97f5ed16165e9b9562fb76edcd6b1891331b7eaac4ef5ace844/kohler/peteramati"
---

Peteramati
==========

Peteramati is a Web system for collecting, evaluating, and grading student
programming assignments. It collects student assignments using Git. Student
assignment code runs in Linux containers, segregated from the main machine.
Students can run test code themselves.

Peteramati is named after Peter Amati, one of my most important teachers. Mr.
Amati taught AP biology at Holliston High School, Holliston, Massachusetts. In
the classroom, he was exacting, passionate, warm, inspirational, a delight.
-Eddie Kohler

Configuration
-------------

Peteramati is configured primarily through the `psets.json` file. See
[devel/psetsjson.md](https://github.com/kohler/peteramati/blob/HEAD/devel/psetsjson.md) for more information.

Installation
------------

1. Run `lib/createdb.sh` to create the database. Use `lib/createdb.sh OPTIONS`
   to pass options to MariaDB, such as `--user` and `--password`. Many MariaDB
   installations require privilege to create tables, so you may need `sudo
   lib/createdb.sh OPTIONS`. Run `lib/createdb.sh --help` for more
   information. You will need to decide on a name for your database (no spaces
   allowed).
