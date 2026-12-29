---
repo: "beaker-project/beaker"
name: "beaker"
description: "Hardware integration testing system and lab automation for Fedora and RHEL"
readmeQualityOk: true
url: "https://github.com/beaker-project/beaker"
homepage: "http://beaker-project.org/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["python", "testing", "beaker", "lab-automation", "pxe", "netboot", "provisioning", "infrastructure", "hacktoberfest"]
stars: 90
forks: 56
openIssues: 28
closedIssues: 61
watchers: 18
contributors: 55
recentReleases: 0
createdAt: "2010-09-26T23:21:50Z"
lastCommitAt: "2026-12-29T14:33:57Z"
lastReleaseAt: "2020-11-25T12:25:04Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 93
undervaluedScore: 51
maintainers: ["StykMartin", "Yuki638"]
openGraphImageUrl: "https://opengraph.githubassets.com/f82285566169e0a9c1de2438bb5a1368e203552b1f2618a87db54dae99a4589e/beaker-project/beaker"
discussionCount: 8
---

Beaker is open-source software for managing and automating labs of test 
computers.

See the [Beaker homepage](http://beaker-project.org/) for further 
documentation and information about the Beaker project.
The [Developer guide](https://beaker-project.org/dev/guide/) in particular 
might be useful if you are working on Beaker.

Community Chat Channel
----------------------

[Matrix](https://matrix.org/) community chat channel located at any of the below locations:

* <https://chat.fedoraproject.org/#/room/#beaker:fedora.im>  Fedora Project's web client
* <https://app.element.io/#/room/#beaker:fedora.im>  Element web client
* <https://matrix.to/#/#beaker:fedora.im>

Repo Layout
-----------

* `Server/`

    + `assets/`  
      Source files for static assets (JavaScript, LESS) which are served to the 
      web browser. The webassets module manages compilation and minification of 
      the raw source files into a form suitable for serving to the browser.

    + `bkr/server/tools/`  
      Various modules that are run as ancillary processes to the server.

    + `bkr/server/config/`  
      These are application specific configuration items.
