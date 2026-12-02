---
repo: "host-yt/caddy-proxy-manager"
name: "caddy-proxy-manager"
description: "Caddy Proxy Manager - a self-hosted, multi-tenant alternative to Nginx Proxy Manager. Point domains at backends with automatic HTTPS, WAF, GeoIP, WireGuard mesh, and an API + Terraform provider. Single Go binary."
readmeQualityOk: true
url: "https://github.com/host-yt/caddy-proxy-manager"
homepage: "https://host.yt"
language: "Go"
languages: ["Go", "Go Template"]
languagePcts: [77, 20]
topics: ["caddy", "caddy-server", "docker", "golang", "homelab", "letsencrypt", "proxy-manager", "reverse-proxy", "self-hosted", "wireguard"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 35
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-24T14:48:28Z"
lastCommitAt: "2026-12-02T09:27:12Z"
lastReleaseAt: "2026-07-26T22:11:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 55
maintainers: ["marcoome", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf25dff153678fc13f2f68a73b1bd4277f04ab6797ca5911cfd6a9d278469fc3/host-yt/caddy-proxy-manager"
discussionCount: 2
---

# Hostyt Proxy Gateway

**A Caddy proxy manager - the self-hosted, multi-tenant alternative to Nginx Proxy Manager, built on [Caddy](https://caddyserver.com).**

Hostyt Proxy Gateway is a self-hosted control panel - a Caddy web UI - for a
fleet of [Caddy](https://caddyserver.com) reverse-proxy nodes. Point your
domains at backends through the web UI with automatic HTTPS, or run it as a
hosting platform: customers get a VPS with a fixed backend IP and a fixed
range of public ports and map their own domains to those ports. Scale it out
and it becomes a multi-node Caddy fleet - a self-hosted CDN you operate
yourself, with WireGuard tunnels to origin and per-node failover. The
control plane configures every node over WireGuard, drives Let's Encrypt
issuance, runs a WAF + GeoIP, and surfaces traffic stats.

**Status:** v1.14.0. Stack: Go 1.26.10, chi, MariaDB/MySQL or SQLite, Redis, Caddy 2.11.
Single binary ~21 MB image, ~28 MB idle RAM.
