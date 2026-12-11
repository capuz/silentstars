---
repo: "JavierOlmedo/ipdiscover"
name: "ipdiscover"
description: "🔍 A simple tool to obtain long lists of ips from domains using goroutines"
readmeQualityOk: true
url: "https://github.com/JavierOlmedo/ipdiscover"
homepage: "https://hackpuntes.com"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["hacking-tool", "bugbounty", "bughunter", "domain", "ip", "recon"]
stars: 26
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2019-07-29T11:38:18Z"
lastCommitAt: "2026-12-11T19:52:52Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 80
undervaluedScore: 31
maintainers: ["JavierOlmedo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8891d46ade52c11eb6775c155d8ff8c15cc7bedb864e6a925e9117624feda185/JavierOlmedo/ipdiscover"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/javierolmedo"]
---

## About ipdiscover
ipdiscover is a golang tool designed to obtain long lists of IPs from domains. It helps penetration tester and bug bounty hunters to quickly collect IPs to work with other tools, for example, nmap.

## Install

```
▶ go get -u github.com/JavierOlmedo/ipdiscover
```

## Usage

ipdiscover accepts line-delimited domains on `stdin`:

```
▶ cat domains.txt
google.es
google.net
google.com
google.edu
▶ cat domains.txt | ipdiscover
google.es;172.217.16.227
google.net;216.58.211.36
google.com;172.217.17.14
google.edu;Unknown
```

Only one domain:
```
▶ ipdiscover google.es
google.es;172.217.16.227
```

## Concurrency

You can set the concurrency level with the `-t` flag and specifying a number (default 23 concurrencies):

```
▶ cat domains.txt | ipdiscover -t 99
```

## All IPs Nslookup

You can get all ips of a domain that solves nslookup using the `-a` flag:

```
▶ cat domains.txt | ipdiscover -a
```

## Credit
This tool was inspired by @tomnomnom [scripts](https://github.com/tomnomnom?utf8=%E2%9C%93&tab=repositories&q=&type=&language=go). Thanks to them I learned to program in Go!
