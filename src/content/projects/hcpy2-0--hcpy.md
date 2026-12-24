---
repo: "hcpy2-0/hcpy"
name: "hcpy"
description: "Python tool to talk to Home Connect appliances over the local network (no cloud required)"
readmeQualityOk: true
url: "https://github.com/hcpy2-0/hcpy"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 401
forks: 57
openIssues: 25
closedIssues: 102
watchers: 21
contributors: 23
recentReleases: 0
createdAt: "2024-03-18T16:54:33Z"
lastCommitAt: "2026-12-24T12:33:55Z"
lastReleaseAt: "2025-01-31T13:44:22Z"
status: "thriving"
tags: ["community_hub"]
healthScore: 81
undervaluedScore: 24
maintainers: ["Meatballs1", "Snypes88", "enesigneci"]
openGraphImageUrl: "https://opengraph.githubassets.com/95e2fb5fbebc870ee93c3d555297ba60c9ce923143a0ac0efc91953c2e2c61f4/hcpy2-0/hcpy"
discussionCount: 26
---

# Interface with Home Connect appliances in Python

This is a very, very beta interface for Bosch-Siemens Home Connect
devices through their local network connection.  Unlike most
IoT devices that have a reputation for very bad security, BSG seem to have
done a decent job of designing their system, especially since
they allow a no-cloud local control configuration.  The protocols
seem sound, use well tested cryptographic libraries (TLS PSK with
modern ciphres) or well understood primitives (AES-CBC with HMAC),
and should prevent most any random attacker on your network from being able to
[take over your appliances to mine cryptocurrency](http://www.antipope.org/charlie/blog-static/2013/12/trust-me.html).

*WARNING: This tool not ready for prime time and is still beta!*

## Setup

### HomeAssistant Addon

Follow the instructions in the [wiki](https://github.com/hcpy2-0/hcpy/wiki/HomeAssistant-Addon)
