---
repo: "Nanopublication/nanopub-java"
name: "nanopub-java"
description: "Java library for nanopublications based on RDF4J"
readmeQualityOk: true
url: "https://github.com/Nanopublication/nanopub-java"
homepage: "https://nanopublication.github.io/nanopub-java/"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["nanopublications"]
stars: 33
forks: 17
openIssues: 30
closedIssues: 59
watchers: 6
contributors: 14
recentReleases: 0
createdAt: "2013-04-08T07:53:41Z"
lastCommitAt: "2026-12-18T14:28:44Z"
lastReleaseAt: "2018-03-09T08:45:21Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 61
maintainers: ["tkuhn", "semantic-release-bot", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe4059f5625d0378d8d298c1991796a73195c76f8a388eccfa218e6a7d6e814b/Nanopublication/nanopub-java"
---

# nanopub-java

This is a Java library for nanopublications (see http://nanopub.net) based on
RDF4J.

It implements the formal structure defined in the [official nanopublication
guidelines](http://nanopub.net/guidelines/working_draft/).

## Usage as Java Library

The easiest way to use this library in your project is to let Maven download it
from The Central Repository, with an entry in your pom.xml file as shown
[here](https://central.sonatype.com/artifact/org.nanopub/nanopub).

Alternatively, you might want to use one of the [pre-built
jar files](https://github.com/Nanopublication/nanopub-java/releases).

The MongoDB driver is an optional dependency: if your project uses the classes that read
nanopubs from MongoDB (`NanopubDb`, or `NanopubStream.fromMongoCursor`), declare
`org.mongodb:mongodb-driver-sync` in your own pom.xml. The command-line jar includes it.

## Quickstart Java Instructions

In a nutshell, to create and publish nanopublications, you need to first make sure you have a
local keypair. To create such a keypair, run just once:

```java
MakeKeys.make("~/.nanopub/id", SignatureAlgorithm.RSA);
```
