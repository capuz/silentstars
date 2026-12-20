---
repo: "mosajjal/sniproxy"
name: "sniproxy"
description: "SNI Proxy with Embedded DNS Server"
readmeQualityOk: true
url: "https://github.com/mosajjal/sniproxy"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 282
forks: 58
openIssues: 2
closedIssues: 58
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2020-11-22T03:47:00Z"
lastCommitAt: "2026-12-20T09:38:07Z"
lastReleaseAt: "2022-08-25T06:43:01Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 94
undervaluedScore: 38
maintainers: ["mosajjal", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/58e346848b9b26f83c8b4ccdc299b53363afa35ee0e9f559239f5744d8f58a58/mosajjal/sniproxy"
fundingLinks: ["GITHUB:https://github.com/mosajjal"]
discussionCount: 12
---

# sniproxy

An SNI proxy with a built-in DNS server. It intercepts DNS queries, responds with its own IP address, then proxies the incoming TLS/HTTP connections to the real destination by reading the SNI (Server Name Indication) or Host header.

This is useful when you want to selectively proxy traffic for specific domains through a server, without needing to set up a full VPN. Point your DNS at sniproxy, and it handles the rest.

Continuation of [byosh](https://github.com/mosajjal/byosh) and [SimpleSNIProxy](https://github.com/ziozzang/SimpleSNIProxy).

## How it works

1. Client sends a DNS query for `example.com`
2. sniproxy checks the domain against its ACL rules
3. If the domain should be proxied, sniproxy responds with its own public IP
4. Client connects to sniproxy on port 443 (or 80)
5. sniproxy reads the SNI from the TLS ClientHello (or Host header for HTTP), connects to the real server, and pipes traffic both ways

For domains that shouldn't be proxied, sniproxy forwards the DNS query upstream and returns the real IP.
