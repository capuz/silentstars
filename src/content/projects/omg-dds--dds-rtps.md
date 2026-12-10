---
repo: "omg-dds/dds-rtps"
name: "dds-rtps"
description: "Validation of interoperability of products compliant with OMG DDS-RTPS standard."
readmeQualityOk: true
url: "https://github.com/omg-dds/dds-rtps"
homepage: "https://www.omg.org/spec/DDSI-RTPS/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [37, 27]
stars: 36
forks: 31
openIssues: 2
closedIssues: 11
watchers: 16
contributors: 22
recentReleases: 0
createdAt: "2017-02-17T01:46:42Z"
lastCommitAt: "2026-12-10T15:52:36Z"
lastReleaseAt: "2026-02-27T11:44:49Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 61
maintainers: ["angelrti", "sqt", "stkimmer"]
openGraphImageUrl: "https://opengraph.githubassets.com/b521b67ab7e9426d1c55f86601ce90828d65531627d323a900d346dab51dd855/omg-dds/dds-rtps"
discussionCount: 2
---

# dds-rtps

Validation of interoperability of products compliant with
[OMG DDS-RTPS standard](https://www.omg.org/spec/DDSI-RTPS/).
This is considered one of the core
[DDS Specifications](https://www.dds-foundation.org/omg-dds-standard/).
See https://www.dds-foundation.org/ for an overview of DDS.

The executables found on the
[release tab of this repository](https://github.com/omg-dds/dds-rtps/releases)
test discovery, DDS Topic and QoS matching, and interoperability for different
QoS settings. The goal is to validate that the implementations perform
these functions in compliance with OMG DDS-RTPS standard
and can interoperate with each other.

**Find the latest test report here**: https://omg-dds.github.io/dds-rtps/

**Find the latest test result summary here**: https://omg-dds.github.io/dds-rtps/test_results.html

## Table of contents

* 1\. [Introduction](#introduction)

    * 1.1. [Vocabulary](#vocabulary)

* 2\. [Test Suite](#test-suite)

    * 2.1. [Shape Application parameters](#shape-application-parameters)

    * 2.2. [Return Code](#return-code)

* 3\. [Run Interoperability Test Manually](#run-interoperability-test-manually)

    * 3.1. [Requirements](#requirements)
