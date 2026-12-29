---
repo: "juanluisbaptiste/docker-postfix"
name: "docker-postfix"
description: "Simple SMTP relay docker image."
readmeQualityOk: true
url: "https://github.com/juanluisbaptiste/docker-postfix"
language: "Shell"
languages: ["Shell"]
languagePcts: [92]
topics: ["docker", "docker-postfix", "postfix", "smtp-server"]
stars: 420
forks: 180
openIssues: 2
closedIssues: 49
watchers: 10
contributors: 24
recentReleases: 0
createdAt: "2015-04-16T23:45:55Z"
lastCommitAt: "2026-12-29T05:34:57Z"
lastReleaseAt: "2022-06-29T23:58:00Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 81
undervaluedScore: 24
maintainers: ["juanluisbaptiste", "emailshelp"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bd076b3dbd16a8e1414a4feb7cd8926472e8b787cf6eed246564b2ce4b0333d/juanluisbaptiste/docker-postfix"
discussionCount: 11
---

# docker-postfix

Simple Postfix SMTP TLS relay [docker](http://www.docker.com) alpine based image with no local authentication enabled (to be run in a secure LAN).

This image is available for the following architectures:

* 386
* amd64 (_latest_ and _alpine_ tags)
* armv6
* armv7
* arm64

_If you want to follow the development of this project check out [my blog](https://www.juanbaptiste.tech/category/postfix)._

### Available image tags

We use semantic versioning for this image. For all supported architectures there are the following versioned tags:

* Major (1)
* Minor (1.0)
* Patch (1.0.0)

Additionally the amd64 architecture has the following tags:

* _latest_
* _alpine_

*_NOTES_*:
  * The _alpine_ tag has been switched to use the master branch, but it's irrelevant as it is the same as _latest_.
  * Old CentOS 7 based image is avaiable on the _centos_base_image branch_, but it is not being developed any more.

### Build instructions

Clone this repo and then:

    cd docker-Postfix
    sudo docker build -t juanluisbaptiste/postfix .
