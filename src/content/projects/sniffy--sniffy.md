---
repo: "sniffy/sniffy"
name: "sniffy"
description: "Sniffy - interactive profiler, testing and chaos engineering tool for Java"
readmeQualityOk: true
url: "https://github.com/sniffy/sniffy"
homepage: "https://www.sniffy.io"
language: "Java"
languages: ["Java", "JavaScript"]
languagePcts: [51, 31]
topics: ["java", "profiler", "hibernate", "junit", "fault-tolerance", "chaos-engineering"]
stars: 196
forks: 24
openIssues: 119
closedIssues: 222
watchers: 10
contributors: 7
recentReleases: 0
createdAt: "2014-12-09T20:28:16Z"
lastCommitAt: "2026-12-07T12:30:49Z"
lastReleaseAt: "2015-07-01T18:29:23Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 89
undervaluedScore: 41
maintainers: ["bedrin", "dependabot[bot]", "bedrin-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc8d90edc46efbcc3b28cce3c92bf50b686ed48c2f0dcdf0d3e9e3ff5052458c/sniffy/sniffy"
discussionCount: 3
---

Sniffy
============

Sniffy is a Java profiler which shows the results directly in your browser.
It also brings profiling to your unit (or rather component) tests and allows you to disable certain outgoing connections for fault-tolerance testing.
You can also use Sniffy to capture traffic sent or received by your application - just like Wireshark but without admin permission or 3rd-party dependencies.

Live Demo - [https://demo.sniffy.io/](https://demo.sniffy.io/owners.html?lastName=)

Documentation - [https://www.sniffy.io/docs/latest/](https://www.sniffy.io/docs/latest/)

Servlet integrations
============

The unsuffixed artifacts are the modern Jakarta variants; the `-javax` artifacts are the legacy Javax variants.
The two namespace variants are mutually exclusive.

| Artifact | Verified compatibility |
| --- | --- |
| `sniffy-web` | Java 8 + Servlet 5 + Tomcat 10.0.27; Java 17+ + Tomcat 10.1.57 (Servlet 6.0) or 11.0.24 (Servlet 6.1) |
| `sniffy-spring` | Java 17+ + Spring Framework 7.0.8 + Spring Boot 4.1.0 |
| `sniffy-web-javax` | Java 8 + Javax Servlet + Tomcat 9.0.120 |
| `sniffy-spring-javax` | Java 8 + Spring Framework 5.3.39 + Spring Boot 2.7.18 |
