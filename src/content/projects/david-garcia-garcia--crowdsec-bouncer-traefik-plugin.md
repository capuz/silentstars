---
repo: "david-garcia-garcia/crowdsec-bouncer-traefik-plugin"
name: "crowdsec-bouncer-traefik-plugin"
description: "Traefik plugin for Crowdsec - WAF and IP protection"
readmeQualityOk: true
url: "https://github.com/david-garcia-garcia/crowdsec-bouncer-traefik-plugin"
homepage: "https://david-garcia-garcia.github.io/crowdsec-bouncer-traefik-plugin/"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["traefik", "traefik-plugin"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 13
recentReleases: 8
createdAt: "2025-02-04T06:59:43Z"
lastCommitAt: "2026-12-22T12:55:12Z"
lastReleaseAt: "2026-10-16T06:24:01Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 91
maintainers: ["david-garcia-garcia", "mathieuHa", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d79142d3ab8bbc658d6dfd012f2b808c561f75045153b731266325ef85ff89fe/david-garcia-garcia/crowdsec-bouncer-traefik-plugin"
---

# Crowdsec Bouncer Traefik plugin

## What this plugin is

A CrowdSec bouncer for Traefik. For every request it decides, based on CrowdSec, whether to let the visitor through, ban them, or show them a captcha. Decisions come from community blocklists, your own CrowdSec detections, and (optionally) the CrowdSec AppSec WAF. It can also inspect the same request with an OWASP ModSecurity CRS sidecar (`modsecEnabled`).

It is a rewrite of [maxlerebourg/crowdsec-bouncer-traefik-plugin](https://github.com/maxlerebourg/crowdsec-bouncer-traefik-plugin). What changed:
