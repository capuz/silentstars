---
repo: "MiniDNS/minidns"
name: "minidns"
description: "DNS library for Android and Java SE"
readmeQualityOk: true
url: "https://github.com/MiniDNS/minidns"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["dns-library", "dnssec", "android", "java", "dns-client"]
stars: 245
forks: 64
openIssues: 44
closedIssues: 64
watchers: 14
contributors: 12
recentReleases: 0
createdAt: "2014-04-02T19:57:35Z"
lastCommitAt: "2026-12-27T12:41:11Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 38
maintainers: ["Flowdalic"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ceeb83aa9ee587524c230cd5581fd61ea41d0f892ec214fc12e303106a91ce7/MiniDNS/minidns"
---

MiniDNS - A DNSSEC enabled DNS library
======================================

MiniDNS ("**M**odular **I**nternet **N**ame **I**nformer for **DNS**") is a DNS library for Android and Java SE. It can parse resource records (A, AAAA, NS, SRV, …) and is easy to use and extend. MiniDNS aims to be secure, modular, efficient and as simple as possible. It also provides support for **DNSSEC** and **DANE**, and is thus the ideal resolver if you want to bring DNSSEC close to your application.

It comes with a pluggable cache mechanism, a pre-configured cache and an easy to use high-level API (`minidns-hla`) for those who just want to perform a reliable lookup of a domain name.

**Notice:** DNSSEC/DANE support has not yet undergo a security audit.
If you find the project useful and if you are able to provide the resources for a security audit, then please contact us.

If you are looking for a DNSSEC-enabled resolver in C (and/or Lua) then hava a look at the [Knot Resolver](https://www.knot-resolver.cz/). Also this library is not intended to be used as a DNS server. You might want to
look into [dnsjava](http://dnsjava.org/) for such functionality.
