---
repo: "stklcode/jvaultconnector"
name: "jvaultconnector"
description: "Java Vault Connector - Connect Hashicorp's Vault with your Java application."
readmeQualityOk: true
url: "https://github.com/stklcode/jvaultconnector"
homepage: "https://jvault.stklcode.de"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["vault", "connector", "java", "secret"]
stars: 15
forks: 5
openIssues: 0
closedIssues: 39
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2016-03-25T18:42:01Z"
lastCommitAt: "2026-12-21T19:45:36Z"
lastReleaseAt: "2017-08-19T10:31:14Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 66
maintainers: ["stklcode"]
openGraphImageUrl: "https://opengraph.githubassets.com/69f5d045470435b93c19e8eb6d1c3fc24c643245f365e6bcf8379425aa3f4579/stklcode/jvaultconnector"
---

# Java Vault Connector

Java Vault Connector is a connector library for [Vault](https://www.vaultproject.io) by [Hashicorp](https://www.hashicorp.com) written in Java. The connector allows simple usage of Vault's secret store in own applications.

## Features:

* HTTP(S) backend connector
    * Ability to provide or enforce custom CA certificate
    * Optional initialization from environment variables
* Authorization methods
    * Token
    * Username/Password
    * AppRole (register and authenticate)
* Tokens
    * Creation and lookup of tokens and token roles
    * TokenBuilder for speaking creation of complex configurations
* Secrets
    * Read secrets
    * Write secrets
    * List secrets
    * Delete secrets
    * Renew/revoke leases
    * Raw secret content or JSON decoding
    * KV v1 and v2 support
    * Database secret handling
* Transit API support
* PKI certificate support
* Connector Factory with builder pattern
* Tested against Vault 1.3 to 2.2

## Maven Artifact
```xml
<dependency>
    <groupId>de.stklcode.jvault</groupId>
    <artifactId>jvault-connector</artifactId>
    <version>1.5.7</version>
</dependency>
```
