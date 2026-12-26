---
repo: "apache/maven-changes-plugin"
name: "maven-changes-plugin"
description: "Apache Maven Changes Plugin"
readmeQualityOk: true
url: "https://github.com/apache/maven-changes-plugin"
homepage: "https://maven.apache.org/plugins/maven-changes-plugin/"
language: "Java"
languages: ["Java"]
languagePcts: [90]
topics: ["java", "build-management", "maven", "maven-plugins", "maven-changes-plugin"]
stars: 13
forks: 26
openIssues: 0
closedIssues: 476
watchers: 23
contributors: 48
recentReleases: 0
createdAt: "2017-12-09T15:04:42Z"
lastCommitAt: "2026-12-26T20:38:36Z"
lastReleaseAt: "2025-05-16T06:13:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 98
undervaluedScore: 72
maintainers: ["slachiewicz", "dependabot[bot]", "slawekjaranowski"]
openGraphImageUrl: "https://opengraph.githubassets.com/32410c5772c2c6e086f189fb46f5f0604897bf9220d2fc7013a61f0110419a03/apache/maven-changes-plugin"
---

# Apache Maven Changes Plugin

Tells your users what changed between releases. The plugin reads the changes from a `changes.xml` file in the
project or from an issue tracker (JIRA or GitHub), renders them as site reports, and generates a release
announcement that it can also send by email.

```shell
mvn changes:changes                 # report from src/changes/changes.xml
mvn changes:github-changes          # report from the GitHub issues in <issueManagement>
mvn changes:changes-validate        # validate changes.xml against its schema
mvn changes:announcement-generate   # write target/announcement/announcement.vm
```

The plugin requires Maven 3.9.0 or later and Java 8 or later.

- Documentation: <https://maven.apache.org/plugins/maven-changes-plugin/>
- Issues: <https://github.com/apache/maven-changes-plugin/issues>
- Mailing lists: <https://maven.apache.org/mailing-lists.html>

## Build

```shell
mvn verify
```

Integration tests run with the `run-its` profile. The JIRA, GitHub and mail tests use local mock servers:

```shell
mvn -Prun-its verify
```

Build the site with the sample reports:

```shell
mvn install -DskipTests
mvn site -Preporting
```
