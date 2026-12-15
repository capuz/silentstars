---
repo: "sbt/docker-sbt"
name: "docker-sbt"
description: "Official sbt docker images"
readmeQualityOk: true
url: "https://github.com/sbt/docker-sbt"
homepage: "https://hub.docker.com/r/sbtscala/scala-sbt"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [100]
topics: ["docker", "docker-image", "sbt", "scala"]
stars: 333
forks: 229
openIssues: 1
closedIssues: 86
watchers: 11
contributors: 71
recentReleases: 0
createdAt: "2014-12-01T10:44:30Z"
lastCommitAt: "2026-12-15T09:53:35Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 45
maintainers: ["renovate[bot]", "francisdb", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8c10dfc77be9ac97688cdd83192c32f88edcaaada78196fb3853e54cbd4df6a/sbt/docker-sbt"
---

# Daily built sbt Docker images

This repository provides [sbt](http://www.scala-sbt.org) Docker files and images for building [Scala](http://www.scala-lang.org) projects. The images install sbt (which resolves the project's Scala version itself); a standalone `scala` CLI is not bundled.

As we think referencing unstable versions is a bad idea we don't publish a `latest` tag. Images are updated daily.

## Light images (recommended) ##

Light images ship the JDK with sbt installed and the user/permissions set up.
They do **no warmup**: sbt downloads its own runtime, the Scala toolchain, and
your dependencies on first run. The point is a ready-to-use, correctly
configured sbt environment; your `project/build.properties` picks the exact sbt
and sbt resolves the Scala version your project needs. To avoid downloading
everything on every run, keep a cache between runs or
[warm your own image](#warming-your-own-image).

The tags carry no Scala part and only track the sbt *line* (`1.x` / `2.x`),
which always rolls forward to the latest release. Each light image is published
under two tags:
