---
repo: "zigi/zigi"
name: "zigi"
description: "zigi: The git interface for the rest of us!"
readmeQualityOk: true
url: "https://github.com/zigi/zigi"
homepage: "https://zigi.rocks"
language: "REXX"
languages: ["REXX"]
languagePcts: [100]
stars: 76
forks: 23
openIssues: 32
closedIssues: 224
watchers: 13
contributors: 13
recentReleases: 0
createdAt: "2019-10-04T18:55:04Z"
lastCommitAt: "2026-12-18T15:08:07Z"
lastReleaseAt: "2020-07-26T18:51:21Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 97
undervaluedScore: 30
maintainers: ["lbdyck"]
openGraphImageUrl: "https://opengraph.githubassets.com/3231079857213ca303e273cc22c23d76a2cca067f0f4598d51b3ecf8525ff603/zigi/zigi"
---

# Overview

`zigi` is the z/OS ISPF Git Interface and is designed for use by the experienced ISPF developer who needs to interact with `git` hosted source. The installation of `zigi` requires that you have downloaded the `zigi` installer, which you obviously have or you wouldn't be reading this.

The next requirement is to install a ported version of `git` for z/OS. 

Currently there are two ported versions of `git`. One from Rocket Software and the other from the z/OS Open Tools project. Below is a short explanation of how to install `git` from each:

# Step 1 - Installing Git 

## Option 1 - Installing Git from Rocket Software

Point your browser to https://www.rocketsoftware.com/ and create an account. Then install the Rocket installer `miniconda` and follow their instructions.
Then download git, bash, gzip and perl and bring all those files to one directory in USS.

Then head on over to https://gist.github.com/wizardofzos/897b243d4cbe9fbc471ec1396fbbe174 and stick that installer in the
same directory as the things you downloaded from rocket.

Run that script.

You should now have git installed on you Mainframe.

Clone this repository and run the installer via:
