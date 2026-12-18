---
repo: "evenh/intercert"
name: "intercert"
description: "Use Let's Encrypt on private (LAN) servers using DNS validation"
readmeQualityOk: true
url: "https://github.com/evenh/intercert"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["letsencrypt", "internal-network", "dns", "acme"]
stars: 72
forks: 5
openIssues: 0
closedIssues: 134
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2018-09-28T07:25:33Z"
lastCommitAt: "2026-12-18T09:54:54Z"
lastReleaseAt: "2026-12-18T09:29:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 54
maintainers: ["evenh"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0e3b0c1df14d3a1dd727e3681fb2a6cb1488ea16945f39c5117e672ad069966/evenh/intercert"
---

# intercert [](https://goreportcard.com/report/github.com/evenh/intercert)

_ACME certificates (Let's Encrypt) for machines on a private network._

---
**This project is not stable yet. Contributions are welcome.**

> **Warning**
>
> intercert has no release yet. Test it with the staging directory of Let's Encrypt (the
> default) before you use real certificates.

## How it works

intercert gets certificates for machines that the ACME CA cannot reach.

1. The server runs in your network. It must have access to your DNS provider
   (DigitalOcean, Amazon Route 53 or Google Cloud DNS) and to the ACME directory (usually
   Let's Encrypt).
2. The domain allowlist of the server contains the domains that you control, for example
   `somecompany.io` and `other.co`.
3. A client runs on each machine that needs certificates.
4. The server gets each certificate with a DNS-01 challenge and sends it to the client.
5. The client writes the certificate and its private key to its outputs, for example PEM files
   or the Windows certificate store. Then it runs the hooks. New certificate keys are ECDSA
   P-384.
6.
