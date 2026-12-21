---
repo: "gaissmai/iprange"
name: "iprange"
description: "package iprange is an extension to net/netip. Not all IP address ranges in the wild are CIDRs, very often you have to deal with ranges not representable as a prefix. This library handels IP ranges and CIDRs transparently."
readmeQualityOk: true
url: "https://github.com/gaissmai/iprange"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cidr", "cidr-ranges", "ip", "iprange", "ipv6"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-07-24T15:35:31Z"
lastCommitAt: "2026-12-21T11:01:17Z"
lastReleaseAt: "2022-07-30T17:07:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 47
maintainers: ["gaissmai"]
openGraphImageUrl: "https://opengraph.githubassets.com/85ccd6e235c484d12e7f9265681b787be1053c6ac2e1623d4663430facda9e2a/gaissmai/iprange"
---

# package iprange

## Overview

`package iprange` extends `net/netip` with `IPRange`, an inclusive range
of IP addresses of one address family.

Not all address ranges in the wild are CIDR blocks: DHCP pools, ACLs and
allocation lists are full of ranges like `10.0.0.3-10.0.17.134`.
`IPRange` is to such ranges what `netip.Prefix` is to CIDR blocks: a small
comparable value type with the same style of API. It handles arbitrary
ranges and prefixes alike, and converts between them.
