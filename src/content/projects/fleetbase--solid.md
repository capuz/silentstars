---
repo: "fleetbase/solid"
name: "solid"
description: "Solid Protocol Extension to Store and Share Data with Fleetbase"
readmeQualityOk: true
url: "https://github.com/fleetbase/solid"
language: "PHP"
languages: ["PHP"]
languagePcts: [78]
topics: ["decentralized", "logistics", "solid-pods", "solid-protocol"]
stars: 6
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2023-12-05T02:10:55Z"
lastCommitAt: "2026-12-06T11:30:12Z"
lastReleaseAt: "2026-12-06T11:30:37Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 83
undervaluedScore: 79
maintainers: ["roncodes"]
openGraphImageUrl: "https://opengraph.githubassets.com/412d82fd211df4c99dd40da66750c211459f9f6aab54d41b1cc94fbefc79bb91/fleetbase/solid"
postedAt: "2026-12-04T04:51:51.142Z"
---

Solid Protocol extension to store and share Fleetbase data in Solid pods.

## Overview

[Solid](https://solidproject.org) is a specification, led by Sir Tim Berners-Lee, in which people and organizations keep their data in online data stores ("pods") that they control, and grant applications access to it through a WebID and Solid-OIDC. Data in a pod is Linked Data (RDF), so any Solid-compatible application can read it rather than it being locked into one platform.

This extension connects Fleetbase to a Solid server. Each Fleetbase user links a Solid WebID to their Fleetbase organization, browses and manages the contents of their pod from the Fleetbase console, and exports Fleet-Ops records (vehicles, drivers, contacts, and orders) into the pod as Turtle documents.

Solid ships as both a Laravel package and an Ember engine. The backend package provides the Solid client, the Solid-OIDC handshake, the pod and ACL services, the Fleet-Ops export, routes, and migrations. The frontend engine provides the Solid console screens and the admin server configuration panel.
