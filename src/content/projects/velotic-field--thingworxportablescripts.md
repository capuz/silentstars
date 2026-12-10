---
repo: "Velotic-Field/ThingworxPortableScripts"
name: "ThingworxPortableScripts"
description: "Scripts for running thingworx portable"
readmeQualityOk: true
url: "https://github.com/Velotic-Field/ThingworxPortableScripts"
language: "Batchfile"
languages: ["Batchfile", "Shell"]
languagePcts: [69, 31]
topics: ["thingworx-warehouse", "thingworx-setup", "thingworx-portable"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2020-11-24T13:01:30Z"
lastCommitAt: "2026-12-10T18:47:02Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 43
maintainers: ["abalousek"]
openGraphImageUrl: "https://opengraph.githubassets.com/32fd7a2f2dc6e37086c28d8780fe2f542ebd47f438199ff6a73dc88b04b14a03/Velotic-Field/ThingworxPortableScripts"
---

# Portable Blank Thingworx

---

> **Caution**
>
> IT IS NOT ADVISED TO USE THIS THINGWORX DEPLOYMENT IN PRODUCTION ENVIRONMENTS.
> THE INTENDED USE IS IN DEVELOPMENT OF THINGWORX APPLICATIONS. BECAUSE IT'S NOT AN OFFICIAL THINGWORX DEPLOYMENT, Velotic SUPPORT MAY REJECT TICKETS.

---

This is portable version of Thingworx. It's tested on Windows, Linux and macOS.
When using ThingWorx with H2 (versions lower than 9.5), it means that a single folder contains the entire ThingWorx server, that can be archived and moved around.

When using ThingWorx 9.5 or greater, which no longer has H2 database support, configuration for the target database is needed. Please see the [official docs](https://support.ptc.com/help/thingworx/platform/r9.5/en/#page/ThingWorx/Help/Installation/Installation/database_installation_and_configuration_windows.html#) for more information.

## How to use

### Prepare an initial package

This repository only contains scripts and configuration files, and does not redistribute any of the required software packages required to run the Portable ThingWorx.

The following steps must be done to add these software packages on top of this codebase:
