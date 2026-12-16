---
repo: "grafana/pyroscope-java"
name: "pyroscope-java"
description: "pyroscope java integration"
readmeQualityOk: true
url: "https://github.com/grafana/pyroscope-java"
language: "Java"
languages: ["Java"]
languagePcts: [85]
stars: 125
forks: 55
openIssues: 51
closedIssues: 74
watchers: 11
contributors: 33
recentReleases: 0
createdAt: "2021-06-11T04:31:22Z"
lastCommitAt: "2026-12-16T01:02:20Z"
lastReleaseAt: "2022-04-08T10:02:38Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 85
undervaluedScore: 40
maintainers: ["renovate-sh-app[bot]", "korniltsev-grafanista", "arnabnandy7"]
openGraphImageUrl: "https://opengraph.githubassets.com/626a67001ce19370537e7016fd8d0f196132a933c275055549b3fc92ae0d363b/grafana/pyroscope-java"
---

# Pyroscope Java agent

The Java profiling agent for Pyroscope.io. Based
on [async-profiler](https://github.com/jvm-profiling-tools/async-profiler).

## Distribution

The agent is distributed as a single JAR file `pyroscope.jar`. It contains native async-profiler libraries for:

- Linux on x64;
- Linux on ARM64;
- MacOS on x64.
- MacOS on ARM64.

## Windows OS support

It also contains support for Windows OS, through JFR profiler. In order to use JFR as profiler in place of
async-profiler,
you need to configure profiler type, either through configuration file or environment variable.

By setting `PYROSCOPE_PROFILER_TYPE` configuration variable to `JFR`, agent will use JVM built-in profiler.

## Downloads

Visit [releases](https://github.com/pyroscope-io/pyroscope-java/releases) page to download the latest version
of `pyroscope.jar`

## Usage

Visit [docs](https://pyroscope.io/docs/java/) page for usage and configuration documentation.

## Building

Building the agent requires JDK 17 or later. CI builds with JDK 21.
The packaged agent still targets Java 8.

```shell
./gradlew shadowJar
```

The file will be in `agent/build/libs/pyroscope.jar`.
