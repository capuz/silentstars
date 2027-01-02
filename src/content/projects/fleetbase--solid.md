---
repo: "fleetbase/solid"
name: "solid"
description: "Solid Protocol Extension to Store and Share Data with Fleetbase"
readmeQualityOk: true
url: "https://github.com/fleetbase/solid"
language: "PHP"
languages: ["PHP"]
languagePcts: [73]
topics: ["decentralized", "logistics", "solid-pods", "solid-protocol"]
stars: 7
forks: 7
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2023-12-05T02:10:55Z"
lastCommitAt: "2026-12-23T05:11:44Z"
lastReleaseAt: "2026-12-23T05:12:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 69
undervaluedScore: 73
maintainers: ["roncodes"]
openGraphImageUrl: "https://opengraph.githubassets.com/affa3652fc42b98bcd585c91b29a74d5ad5b33906358d784e49035c248f312c8/fleetbase/solid"
postedAt: "2026-12-04T04:51:51.142Z"
---

Solid Protocol extension to store and share Fleetbase data in Solid pods.

## Overview

[Solid](https://solidproject.org) is a specification, led by Sir Tim Berners-Lee, in which people and organizations keep their data in online data stores ("pods") that they control, and grant applications access to it through a WebID and Solid-OIDC. Data in a pod is Linked Data (RDF), so any Solid-compatible application can read it rather than it being locked into one platform.

This extension connects Fleetbase to a Solid server. Each Fleetbase user links a Solid WebID to their Fleetbase organization, browses and manages the contents of their pod from the Fleetbase console, and exports Fleet-Ops records (vehicles, drivers, contacts, and orders) into the pod as Turtle documents.

Solid ships as both a Laravel package and an Ember engine. The backend package provides the Solid client, the Solid-OIDC handshake, the pod and ACL services, the Fleet-Ops export, routes, and migrations. The frontend engine provides the Solid console screens and the admin server configuration panel.
