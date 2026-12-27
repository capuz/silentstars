---
repo: "trick77/nftables-blacklist"
name: "nftables-blacklist"
description: "A bash script to ban large numbers of IP addresses published in blacklists."
readmeQualityOk: true
url: "https://github.com/trick77/nftables-blacklist"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["blacklist", "shell", "ipset", "firewall", "ip-blacklist", "ip-blocklist", "nftables"]
stars: 57
forks: 10
openIssues: 25
closedIssues: 37
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2013-10-12T19:12:38Z"
lastCommitAt: "2026-12-27T07:45:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 36
maintainers: ["trick77", "dependabot[bot]", "Ignotum77"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce7a04db9b03c534d373e6cec0e8663cddab9296c611c28511355a80729bcbc4/trick77/nftables-blacklist"
---

# nftables-blacklist (formerly ipset-blacklist)

> ⭐ This repo survived thirteen years and a spell in the Arctic Code Vault, then a coding agent I was running flipped it private for about two minutes. GitHub responded by vaporising all 766 stars and cutting all 181 forks loose. The code is fine. My pride is not.
>
> **If you forked before 25 August 2026:** your copy still works, it is just no longer linked here. Re-fork if you want GitHub's "Sync fork" button back.
>
> **If you had starred it:** yours is gone too. A re-star is appreciated, but the script works either way.

A Bash script that automatically downloads public IP blacklists and blocks them using nftables to keep script kiddies, botnets, and other unwanted traffic off your Linux server. Supports IPv4, IPv6, and CIDR aggregation with built-in whitelisting, cron scheduling, and automatic server IP detection.
