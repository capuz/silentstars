---
repo: "apache/flink-connector-jdbc"
name: "flink-connector-jdbc"
description: "Apache flink"
readmeQualityOk: true
url: "https://github.com/apache/flink-connector-jdbc"
homepage: "https://flink.apache.org/"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["connector", "datastream", "flink", "jdbc", "sql", "table"]
stars: 182
forks: 228
openIssues: 0
closedIssues: 0
watchers: 26
contributors: 117
recentReleases: 0
createdAt: "2022-11-23T21:59:29Z"
lastCommitAt: "2026-12-08T17:58:31Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 82
undervaluedScore: 47
maintainers: ["MartijnVisser", "spuru9", "snuyanzin"]
openGraphImageUrl: "https://opengraph.githubassets.com/23c54b5a70902838dc15b4cef9fd9d59f5be1242f4f63a242582bacd2198feef/apache/flink-connector-jdbc"
---

# Apache Flink JDBC Connector

This repository contains the official Apache Flink JDBC connector.

## Apache Flink

Apache Flink is an open source stream processing framework with powerful stream- and batch-processing capabilities.

Learn more about Flink at [https://flink.apache.org/](https://flink.apache.org/)

## Building the Apache Flink JDBC Connector from Source

Prerequisites:

* Unix-like environment (we use Linux, Mac OS X)
* Git
* Maven (we recommend version 3.9.16)
* Java 11

```
git clone https://github.com/apache/flink-connector-jdbc.git
cd flink-connector-jdbc
mvn clean package -DskipTests
```

The resulting jars can be found in the `target` directory of the respective module.

## Developing Flink

The Flink committers use IntelliJ IDEA to develop the Flink codebase.
We recommend IntelliJ IDEA for developing projects that involve Scala code.

Minimal requirements for an IDE are:
* Support for Java and Scala (also mixed projects)
* Support for Maven with Java and Scala

### IntelliJ IDEA

The IntelliJ IDE supports Maven out of the box and offers a plugin for Scala development.
