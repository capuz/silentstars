---
repo: "bluemaex/home-assistant-addons"
name: "home-assistant-addons"
description: "bluemaex's Add-ons for Home Assistant"
readmeQualityOk: true
url: "https://github.com/bluemaex/home-assistant-addons"
homepage: "https://bluemaex.github.io/home-assistant-config/"
language: "Go Template"
languages: ["Go Template", "Dockerfile", "Shell"]
languagePcts: [40, 37, 23]
topics: ["hassio-addons", "home-assistant", "home-assistant-addons"]
stars: 29
forks: 1
openIssues: 3
closedIssues: 11
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-08-10T19:37:12Z"
lastCommitAt: "2026-12-16T02:14:13Z"
lastReleaseAt: "2023-07-30T14:58:13Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 60
maintainers: ["bluemaex", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a29c5b89a283f96d8a38758a522584eaa0c32fed878b726a44196de25f69304c/bluemaex/home-assistant-addons"
discussionCount: 2
---

# bluemaex's Add-ons Shack

## About

Home Assistant allows anyone to create add-on repositories to share their
add-ons for Home Assistant easily. This repository contains my personal,
but free to use [Home Assistant Add-ons][ha-addons].

## Usage

Adding this add-ons repository to your Home Assistant instance is pretty
straightforward. In the Home Assistant add-on store, a possibility to
add a repository is provided.

1. Navigate in your Home Assistant frontend to **Supervisor -> Add-on Store**
1. Add this new repository by URL (`https://github.com/bluemaex/home-assistant-addons`)
1. Find the add-on that you want to use and click it
1. Click on the "INSTALL" button

## Add-ons

This repository contains the following add-ons:

### &#10003; [Grafana Loki][addon-grafana-loki]

Grafana Loki is a horizontally-scalable, highly-available, multi-tenant log aggregation system inspired by Prometheus

[:books: Grafana Loki add-on documentation][addon-doc-grafana-loki]

### &#10003; [Grafana Promtail][addon-grafana-promtail]

Promtail is an agent which ships the contents of local logs to a private Loki instance or Grafana Cloud.
