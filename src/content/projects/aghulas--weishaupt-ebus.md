---
repo: "aghulas/weishaupt-ebus"
name: "weishaupt-ebus"
description: "Workbench for contributing eBUS message definitions of Weishaupt heating systems (WTC, Kromschröder WCM) to ebusd"
readmeQualityOk: true
url: "https://github.com/aghulas/weishaupt-ebus"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 5
forks: 1
openIssues: 12
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-16T09:26:51Z"
lastCommitAt: "2026-12-28T07:54:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 45
maintainers: ["aghulas"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d94be8d101b9f7d4652bca5532564eaa6c018f434af1c035ab9c24f61793e9d/aghulas/weishaupt-ebus"
---

# weishaupt-ebus

Workbench for eBUS message definitions of Weishaupt heating systems for
[ebusd](https://github.com/john30/ebusd): they are published from a fork and proposed to the
official project in parallel.

**In Home Assistant**, the recommended way is the MQTT bridge
[weishaupt2mqtt](https://github.com/aghulas/weishaupt2mqtt): one add-on (**Weishaupt2MQTT**, from
the add-on repository `https://github.com/aghulas/ha-addons#weishaupt`) that holds ebusd, the
definitions and guarded writes, and publishes the heating system on MQTT; the integration
[ha-weishaupt](https://github.com/aghulas/ha-weishaupt) turns that into devices and entities. Start
with the bridge's README: it gives the installation, the checks, how to write a setting and how to
undo, and its limits. Nothing has to be downloaded from here for that way (integration 1.5.0 or
later; earlier versions create their entry against an ebusd add-on only).
