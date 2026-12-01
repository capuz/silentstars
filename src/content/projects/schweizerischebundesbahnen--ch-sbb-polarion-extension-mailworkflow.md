---
repo: "SchweizerischeBundesbahnen/ch.sbb.polarion.extension.mailworkflow"
name: "ch.sbb.polarion.extension.mailworkflow"
description: "This is a Polarion extension which provides ability to send calendar appointments from WorkItem workflows"
readmeQualityOk: true
url: "https://github.com/SchweizerischeBundesbahnen/ch.sbb.polarion.extension.mailworkflow"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [61, 32]
topics: ["polarion", "polarion-alm", "polarion-extension"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2025-02-05T17:52:55Z"
lastCommitAt: "2026-12-01T09:01:25Z"
lastReleaseAt: "2026-08-21T15:19:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 76
maintainers: ["renovate[bot]", "yurtsevich-sbb", "grigoriev"]
openGraphImageUrl: "https://opengraph.githubassets.com/76cacff06139821e4d78fd7396e62e6080d6392b8bf98758c3b64c995954901e/SchweizerischeBundesbahnen/ch.sbb.polarion.extension.mailworkflow"
discussionCount: 0
---

# Mail Workflow extension for Polarion ALM

> **Important**
>
> Starting from version 2.0.0 only latest version of Polarion is supported.
> Right now it is Polarion 2606.

## Quick start

The latest version of the extension can be downloaded from the [releases page](https://github.com/SchweizerischeBundesbahnen/ch.sbb.polarion.extension.mailworkflow/blob/HEAD/../../releases/latest) and installed to Polarion instance without necessity to be compiled from the sources.
The extension should be copied to `<polarion_home>/polarion/extensions/ch.sbb.polarion.extension.mailworkflow/eclipse/plugins` and changes will take effect after Polarion restart.
> **Important**
>
> Do not forget to clear `<polarion_home>/data/workspace/.config` folder after extension installation/update to make it work properly.

## Build

This extension can be produced using maven:

```bash
mvn clean package
```

## Installation to Polarion

To install the extension to Polarion `ch.sbb.polarion.extension.mailworkflow-<version>.jar`
should be copied to `<polarion_home>/polarion/extensions/ch.sbb.polarion.extension.mailworkflow/eclipse/plugins`
It can be done manually or automated using maven build:
