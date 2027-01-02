---
repo: "apache/camel-karaf"
name: "camel-karaf"
description: "Apache Camel Karaf support"
readmeQualityOk: true
url: "https://github.com/apache/camel-karaf"
homepage: "https://camel.apache.org"
language: "Java"
languages: ["Java"]
languagePcts: [95]
topics: ["camel", "integration", "java", "karaf", "osgi", "eip"]
stars: 41
forks: 69
openIssues: 4
closedIssues: 214
watchers: 27
contributors: 60
recentReleases: 0
createdAt: "2020-03-14T09:48:41Z"
lastCommitAt: "2027-01-02T10:40:12Z"
lastReleaseAt: "2026-09-09T16:37:46Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 87
undervaluedScore: 49
maintainers: ["jbonofre", "oscerd", "f2par0"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b7336fa7d73a2ac67adca525504bcd0ac5409d9cef5b564c5f4c3346ea2ee06/apache/camel-karaf"
---

# Apache Camel Karaf

[Apache Camel](http://camel.apache.org/) is a powerful open source integration framework based on known
Enterprise Integration Patterns with powerful bean integration.

This project provides Apache Karaf support for Apache Camel.

## Build

To build camel-karaf, simple do:

```
mvn clean install
```

If you want to skip the tests, you can do:

```
mvn clean install -DskipTests
``` 

## Upgrade

If you want to upgrade camel-karaf to a new camel version, here's the process:

1. camel repository has to be cloned in the same folder as camel-karaf repository:

```
git clone https://github.com/apache/camel
```

2. in the camel repository, you have to checkout on the target version tag:

```
cd camel
git checkout camel-x.y.z
```

3. once you have built camel-karaf, you can find the update tool in `tooling/camel-upgrade` folder. Go in this folder:

```
cd tooling/camel-upgrade
```

4. you can now run the upgrade tool:

```
java -jar target/camel-upgrade-*.jar
```

5. When done, you can review the changes (with `git diff` for instance) and create a Pull Request.

## Release

Here's the process to do a camel-karaf release:

1. Create the release tag:
